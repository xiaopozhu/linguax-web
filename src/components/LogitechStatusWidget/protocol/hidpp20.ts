// HID++ 2.0 WebHID 会话：复用 PairingWidget 的 HidppTransport，
// 探测接收器槽位（1..6）或直连 USB 罗技鼠标（0xFF），读取名称、电量、硬件 DPI、SmartShift 滚轮模式。

import {
  REPORT_ID_SHORT,
  REPORT_ID_LONG,
  encode,
  type HidppMessage,
} from '@site/src/components/PairingWidget/protocol/codec.js';
import { HidppError, HidppTimeout, HidppTransport } from '@site/src/components/PairingWidget/protocol/hidpp';
import { detectReceiverKind } from '@site/src/components/PairingWidget/protocol/receiver-adapter';
import {
  FEATURE_ADJUSTABLE_DPI,
  FEATURE_BATTERY_LEVEL,
  FEATURE_BATTERY_VOLTAGE,
  FEATURE_DEVICE_NAME,
  FEATURE_SMARTSHIFT,
  FEATURE_SMARTSHIFT_ENHANCED,
  FEATURE_UNIFIED_BATTERY,
  decodeBatteryLevel,
  decodeBatteryVoltage,
  decodeDpiList,
  decodeSensorDpi,
  decodeUnifiedBattery,
  decodeWheelStatus,
  encodeSetDpiParams,
  makeCommandByte,
  matchHidpp20Response,
  type Hidpp20Battery,
  type Hidpp20DpiCapability,
  type Hidpp20WheelStatus,
} from './hidpp20-codec.js';

export interface LogitechDeviceSnapshot {
  deviceIdx: number;
  name: string;
  battery: Hidpp20Battery | null;
  dpi: {
    featureIdx: number;
    current: number;
    defaultDpi: number;
    capability: Hidpp20DpiCapability;
  } | null;
  wheel: {
    featureIdx: number;
    featureId: number;
    getFn: number;
    setFn: number;
    status: Hidpp20WheelStatus;
  } | null;
}

export class Hidpp20Client {
  private transport: HidppTransport;
  private opened = false;

  constructor(public readonly device: HIDDevice) {
    this.transport = new HidppTransport(device);
  }

  async open(): Promise<void> {
    if (this.opened) return;
    await this.transport.open();
    this.opened = true;
  }

  async close(): Promise<void> {
    this.opened = false;
    await this.transport.close();
  }

  /** 发送单条 HID++ 2.0 功能请求并等待匹配响应 */
  async requestFeature(
    deviceIdx: number,
    featureIdx: number,
    fnIndex: number,
    params: number[] = [],
    opts: { long?: boolean; timeoutMs?: number } = {},
  ): Promise<HidppMessage> {
    const { long = deviceIdx === 0xff, timeoutMs = 450 } = opts;
    const cmdByte = makeCommandByte(fnIndex);
    const payload = encode(deviceIdx, featureIdx, [cmdByte, ...params], long);
    const reportId = long ? REPORT_ID_LONG : REPORT_ID_SHORT;

    return new Promise<HidppMessage>((resolve, reject) => {
      const timer = setTimeout(() => {
        off();
        reject(new HidppTimeout());
      }, timeoutMs);
      const off = this.transport.subscribe((msg) => {
        const res = matchHidpp20Response(msg, deviceIdx, featureIdx, fnIndex);
        if (!res.matched) return;
        clearTimeout(timer);
        off();
        if (res.errorCode !== undefined) {
          reject(new HidppError(`HID++ 2.0 error 0x${res.errorCode.toString(16)}`, res.errorCode));
        } else {
          resolve(msg);
        }
      });
      this.device.sendReport(reportId, payload).catch((e) => {
        clearTimeout(timer);
        off();
        reject(e);
      });
    });
  }

  /** 通过 IRoot (featureIdx=0, fn=0) 查询 16-bit featureID 对应的运行时索引 */
  async resolveFeatureIndex(deviceIdx: number, featureId: number): Promise<number | null> {
    try {
      const resp = await this.requestFeature(deviceIdx, 0x00, 0x00, [(featureId >> 8) & 0xff, featureId & 0xff]);
      const idx = resp.params[1] ?? 0;
      return idx > 0 ? idx : null;
    } catch {
      return null;
    }
  }

  /** 读取 HID++ 2.0 设备名（0x0005） */
  async readDeviceName(deviceIdx: number): Promise<string> {
    const featIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_DEVICE_NAME);
    if (!featIdx) return '';
    try {
      const lenResp = await this.requestFeature(deviceIdx, featIdx, 0x00);
      const totalLen = Math.min(lenResp.params[1] ?? 0, 64);
      if (totalLen === 0) return '';
      const bytes: number[] = [];
      let offset = 0;
      while (offset < totalLen) {
        const chunkResp = await this.requestFeature(deviceIdx, featIdx, 0x01, [offset], { long: true });
        const chunk = chunkResp.params.subarray(1);
        if (chunk.length === 0) break;
        for (let i = 0; i < chunk.length && bytes.length < totalLen; i++) {
          bytes.push(chunk[i]);
        }
        offset = bytes.length;
      }
      return new TextDecoder('utf-8', { fatal: false })
        .decode(new Uint8Array(bytes))
        .replace(/\0+$/, '')
        .trim();
    } catch {
      return '';
    }
  }

  /** 依次尝试 0x1004 Unified Battery → 0x1000 Level → 0x1001 Voltage */
  async readBattery(deviceIdx: number): Promise<Hidpp20Battery | null> {
    const unifiedIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_UNIFIED_BATTERY);
    if (unifiedIdx) {
      const resp = await this.requestFeature(deviceIdx, unifiedIdx, 0x01).catch(() => null);
      const parsed = resp ? decodeUnifiedBattery(resp.params) : null;
      if (parsed) return parsed;
    }
    const levelIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_BATTERY_LEVEL);
    if (levelIdx) {
      const resp = await this.requestFeature(deviceIdx, levelIdx, 0x00).catch(() => null);
      const parsed = resp ? decodeBatteryLevel(resp.params) : null;
      if (parsed) return parsed;
    }
    const voltIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_BATTERY_VOLTAGE);
    if (voltIdx) {
      const resp = await this.requestFeature(deviceIdx, voltIdx, 0x00).catch(() => null);
      const parsed = resp ? decodeBatteryVoltage(resp.params) : null;
      if (parsed) return parsed;
    }
    return null;
  }

  async readDpi(deviceIdx: number): Promise<LogitechDeviceSnapshot['dpi']> {
    const featIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_ADJUSTABLE_DPI);
    if (!featIdx) return null;
    try {
      const listResp = await this.requestFeature(deviceIdx, featIdx, 0x01, [0x00], { long: true });
      const capability = decodeDpiList(listResp.params);
      const curResp = await this.requestFeature(deviceIdx, featIdx, 0x02, [0x00], { long: true });
      const cur = decodeSensorDpi(curResp.params);
      if (!capability || !cur) return null;
      return {
        featureIdx: featIdx,
        current: cur.current,
        defaultDpi: cur.defaultDpi,
        capability,
      };
    } catch {
      return null;
    }
  }

  async setDpi(deviceIdx: number, featureIdx: number, dpi: number): Promise<number> {
    await this.open();
    await this.requestFeature(deviceIdx, featureIdx, 0x03, encodeSetDpiParams(dpi), { long: true, timeoutMs: 1200 });
    const verify = await this.requestFeature(deviceIdx, featureIdx, 0x02, [0x00], { long: true, timeoutMs: 1200 }).catch(
      () => null,
    );
    const decoded = verify ? decodeSensorDpi(verify.params) : null;
    return decoded?.current ?? dpi;
  }

  async readWheel(deviceIdx: number): Promise<LogitechDeviceSnapshot['wheel']> {
    let featureIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_SMARTSHIFT);
    let featureId = FEATURE_SMARTSHIFT;
    let getFn = 0x00;
    let setFn = 0x01;
    if (!featureIdx) {
      featureIdx = await this.resolveFeatureIndex(deviceIdx, FEATURE_SMARTSHIFT_ENHANCED);
      featureId = FEATURE_SMARTSHIFT_ENHANCED;
      getFn = 0x01;
      setFn = 0x02;
    }
    if (!featureIdx) return null;
    try {
      const resp = await this.requestFeature(deviceIdx, featureIdx, getFn);
      const raw = decodeWheelStatus(resp.params);
      if (!raw) return null;
      // 保护：与 linguax-app 一致，若固件读出非法 autoDisengage=0，回填默认值避免写坏 SmartShift
      let autoDisengage = raw.autoDisengage;
      let third = raw.third;
      if (autoDisengage === 0) {
        if (featureId === FEATURE_SMARTSHIFT_ENHANCED) {
          const caps = await this.requestFeature(deviceIdx, featureIdx, 0x00).catch(() => null);
          autoDisengage = caps && caps.params[2] ? caps.params[2] : 0x10;
          if (third === 0 && caps && (caps.params[1] & 0x01) !== 0 && caps.params[3]) {
            third = caps.params[3];
          }
        } else {
          autoDisengage = third || 0x10;
        }
      }
      return {
        featureIdx,
        featureId,
        getFn,
        setFn,
        status: { mode: raw.mode, autoDisengage, third },
      };
    } catch {
      return null;
    }
  }

  async setWheelMode(
    deviceIdx: number,
    wheel: NonNullable<LogitechDeviceSnapshot['wheel']>,
    nextMode: 1 | 2,
  ): Promise<Hidpp20WheelStatus> {
    await this.open();
    await this.requestFeature(
      deviceIdx,
      wheel.featureIdx,
      wheel.setFn,
      [nextMode, wheel.status.autoDisengage, wheel.status.third],
      { timeoutMs: 1200 },
    );
    return { ...wheel.status, mode: nextMode };
  }

  /** 探测当前 USB 接收器上的全部在线设备，或直连 USB 鼠标本身 */
  async probeAllDevices(): Promise<LogitechDeviceSnapshot[]> {
    await this.open();
    const receiverKind = detectReceiverKind(this.device);
    const indices =
      receiverKind === 'lightspeed'
        ? [1, 2]
        : receiverKind
          ? [1, 2, 3, 4, 5, 6]
          : [0xff];

    const out: LogitechDeviceSnapshot[] = [];
    for (const idx of indices) {
      // 先通过 IRoot Ping (feature 0x00, fn 0x01) 确认设备在线且支持 HID++ 2.0
      const alive = await this.requestFeature(idx, 0x00, 0x01, [0x00, 0x00, 0xaa], { timeoutMs: 220 })
        .then((m) => (m.params[1] ?? 0) >= 2)
        .catch(() => false);
      if (!alive) continue;

      const name = (await this.readDeviceName(idx)) || this.device.productName || `Slot ${idx}`;
      // 必须串行查询：三项都会先走 IRoot (0x00, fn=0x00) 解析 featureIdx，并发会导致同 swId 响应串台
      const battery = await this.readBattery(idx);
      const dpi = await this.readDpi(idx);
      const wheel = await this.readWheel(idx);
      out.push({ deviceIdx: idx, name, battery, dpi, wheel });
    }
    return out;
  }
}
