// Bolt 收发器适配器 — BLEPP (BLE Pro Protocol) 独立实现
// clean-room 依据：Logitech 公开 HID++ 1.0 RAP 扩展寄存器定义（0xC0/0xC1/0xB5 及 0x4D-0x54 通知）
// Bolt firmware 也响应 HID++ 1.0 RAP，但配对不走 0xB2/0xB5 老寄存器，
// 而是走一套新 register：0xC0 discovery + 0xC1 pair + 0xB5 sub-addr 0x60+slot 读设备名

import {
  DEVICE_IDX_RECEIVER,
  SUB_SET_REGISTER,
  SUB_GET_REGISTER,
  SUB_SET_LONG_REGISTER,
  SUB_GET_LONG_REGISTER,
  SUB_ERROR,
  REPORT_ID_LONG,
  REG_NOTIFICATIONS,
  REG_CONNECTION_STATE,
  REG_PAIRING_INFO,
  REG_BLEPP_DEVICE_DISCOVERY,
  REG_BLEPP_DEVICE_PAIRING,
  NOTIF_BLEPP_DISCOVERY,
  NOTIF_BLEPP_DISCOVERY_STATUS,
  NOTIF_BLEPP_PAIRING_STATUS,
  NOTIF_BLEPP_PASSKEY,
  NOTIF_BLEPP_PASSKEY_KEY,
  BLEPP_DISCOVERY_ACTION,
  BLEPP_PAIRING_ACTION,
  BLEPP_STATUS,
  BLEPP_ERROR,
  AUTH_METHOD,
  encode,
  parseBleppDiscoveryHeader,
  parseBleppDiscoveryNameChunk,
  parseBleppDiscoveryStatus,
  parseBleppPairingStatus,
  parseBleppPasskey,
  parseBleppPasskeyProgress,
  parseBoltPairingInfo,
  passkeyDigitsToClickSequence,
} from './codec.js';
import { HidppTransport, HidppError, HidppTimeout, HidppAbort } from './hidpp';
import type {
  DiscoveredDevice,
  PairedDevice,
  PairedDeviceKind,
  PairingHooks,
  ReceiverAdapter,
} from './receiver-adapter';

function boltDeviceKind(deviceType: number): PairedDeviceKind | undefined {
  if (deviceType === 0x01 || deviceType === 0x03) return 'keyboard';
  if (deviceType === 0x02 || deviceType === 0x08 || deviceType === 0x09) return 'mouse';
  return undefined;
}

/** Bolt 收发器最多 6 个 slot */
const MAX_SLOTS = 6;
/** discovery 收集窗口（从第一台设备被发现算起） */
const DISCOVERY_COLLECT_WINDOW_MS = 2000;

/** 一个"正在归并中的" discovery 记录：header 和 name 分片可能不同顺序到来 */
interface DiscoveryAccum {
  header?: ReturnType<typeof parseBleppDiscoveryHeader>;
  nameLength?: number;
  /** 按分片号（part >= 1）索引，保证乱序/重传也能按序拼接 */
  nameChunks: Map<number, Uint8Array>;
  /** 已归并出的 name（长度达标后计算一次） */
  name?: string;
}

function sameBluetoothAddress(notifAddr: number[], targetAddr: number[]): boolean {
  if (notifAddr.length !== 6 || targetAddr.length !== 6) return true;
  // 部分错误通知中 BD addr 全零，放行避免漏掉失败帧
  if (notifAddr.every((b) => b === 0)) return true;
  return notifAddr.every((b, i) => b === targetAddr[i]);
}

export class BoltAdapter implements ReceiverAdapter {
  readonly kind = 'bolt' as const;
  readonly device: HIDDevice;
  readonly maxSlots = MAX_SLOTS;
  private transport: HidppTransport;
  private opened = false;

  constructor(device: HIDDevice) {
    this.device = device;
    this.transport = new HidppTransport(device);
  }

  async open(): Promise<void> {
    if (this.opened) return;
    await this.transport.open();
    // 步骤 a：GET REG 0x00 拿到当前 flags
    // 步骤 b：SET REG 0x00，devicesFlags |= 0x10（wireless notifications on），receiverFlags |= 0x01
    // 步骤 c：SET REG 0x02 CONNECTION_STATE = 2 （FakeDeviceArrival）
    try {
      const cur = await this.transport.registerRequest(
        DEVICE_IDX_RECEIVER,
        SUB_GET_REGISTER,
        REG_NOTIFICATIONS,
      );
      const d0 = (cur.params[1] ?? 0) | 0x10;
      const d1 = (cur.params[2] ?? 0) | 0x01;
      const d2 = cur.params[3] ?? 0;
      await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_NOTIFICATIONS, [d0, d1, d2]);
    } catch {
      // 少数固件对 GET 0x00 返回 error，直接 SET 一个宽松值
      await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_NOTIFICATIONS, [0x10, 0x01, 0x00]);
    }
    // FakeDeviceArrival；失败也不 fatal（有的固件不吃）
    await this.transport
      .registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_CONNECTION_STATE, [0x02, 0x00, 0x00])
      .catch(() => {});
    this.opened = true;
  }

  async close(): Promise<void> {
    this.opened = false;
    await this.transport.close();
  }

  async startPairing(timeoutMs: number, hooks?: PairingHooks, signal?: AbortSignal): Promise<PairedDevice> {
    if (signal?.aborted) throw new HidppAbort();
    await this.open();

    // -------- Discovery ------------------------------------------------------
    const accums = new Map<number, DiscoveryAccum>();
    const finalized: DiscoveredDevice[] = [];
    // 按 BD 地址去重：receiver 在 discovery 窗口里会周期性重播同一台设备，
    // 每次带新的 notifCounter，所以只靠 notifCounter 去重会把一台鼠标显示成 N 台
    const seenBdAddrs = new Set<string>();
    let firstSeenAt = 0;
    let discoveryError: Error | null = null;
    const unsub = this.transport.subscribe((msg) => {
      if (msg.deviceIdx !== DEVICE_IDX_RECEIVER) return;
      if (msg.subId === NOTIF_BLEPP_DISCOVERY_STATUS) {
        const st = parseBleppDiscoveryStatus(msg.params);
        if (st.status !== BLEPP_STATUS.STARTED && st.errorCode !== BLEPP_ERROR.NO_ERROR) {
          discoveryError =
            st.errorCode === BLEPP_ERROR.TIMEOUT
              ? new HidppTimeout('No Bolt device discovered')
              : new HidppError(`Bolt discovery failed: status=${st.status} err=${st.errorCode}`, st.errorCode);
        }
        return;
      }
      if (msg.subId !== NOTIF_BLEPP_DISCOVERY) return;
      this.absorbDiscoveryChunk(msg.params, accums, finalized, seenBdAddrs);
      if (firstSeenAt === 0 && (finalized.length > 0 || accums.size > 0)) {
        firstSeenAt = performance.now();
      }
    });

    // 触发 discovery（timeoutSec=0 = receiver 默认，约 30s；我们自己控 timeout）
    await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_BLEPP_DEVICE_DISCOVERY, [
      0x00,
      BLEPP_DISCOVERY_ACTION.DISCOVER_HID,
      0x00,
    ]);

    let chosen: DiscoveredDevice | null = null;
    try {
      chosen = await this.awaitDiscoveryDecision(
        () => finalized,
        () => firstSeenAt,
        () => discoveryError,
        timeoutMs,
        hooks,
        signal,
      );
    } finally {
      unsub();
      // 无论成败或取消先关闭 discovery，避免 receiver 停留在扫描态
      await this.transport
        .registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_BLEPP_DEVICE_DISCOVERY, [
          0x00,
          BLEPP_DISCOVERY_ACTION.CANCEL_DISCOVERY,
          0x00,
        ])
        .catch(() => {});
    }
    if (!chosen) throw new HidppTimeout('No Bolt device discovered');

    // -------- Pair -----------------------------------------------------------
    return this.pairDiscovered(chosen, hooks, signal);
  }

  /** 归并 0x4F 分片：header (part 0) + name chunks (part 1..N)，按 part 序拼接，长度达标后 finalize；按 BD 地址去重 */
  private absorbDiscoveryChunk(
    params: Uint8Array,
    accums: Map<number, DiscoveryAccum>,
    finalized: DiscoveredDevice[],
    seenBdAddrs: Set<string>,
  ): void {
    // 偏移：params[0..1]=notifCounter (BE)，params[2]=part flag（wire byte5）
    const part = params[2] & 0x03;
    let key: number;
    if (part === 0) {
      const h = parseBleppDiscoveryHeader(params);
      key = h.notifCounter;
      const acc: DiscoveryAccum = accums.get(key) ?? { nameChunks: new Map() };
      acc.header = h;
      accums.set(key, acc);
    } else {
      const c = parseBleppDiscoveryNameChunk(params);
      key = c.notifCounter;
      const acc: DiscoveryAccum = accums.get(key) ?? { nameChunks: new Map() };
      if (c.nameLength != null) acc.nameLength = c.nameLength;
      acc.nameChunks.set(c.part, c.chunk);
      accums.set(key, acc);
    }
    const acc = accums.get(key)!;
    // 尝试 finalize：必须已有 header、part=1 提供的 nameLength，且从 part=1 起连续分片长度达标
    if (acc.header && acc.nameLength != null && acc.name == null) {
      const ordered: Uint8Array[] = [];
      let total = 0;
      for (let p = 1; ; p++) {
        const ch = acc.nameChunks.get(p);
        if (!ch) break;
        ordered.push(ch);
        total += ch.length;
        if (total >= acc.nameLength) break;
      }
      if (total >= acc.nameLength) {
        const buf = new Uint8Array(acc.nameLength);
        let off = 0;
        for (const ch of ordered) {
          const take = Math.min(ch.length, acc.nameLength - off);
          buf.set(ch.subarray(0, take), off);
          off += take;
          if (off >= acc.nameLength) break;
        }
        acc.name = new TextDecoder('utf-8', { fatal: false }).decode(buf).replace(/\0+$/, '').trim();
        accums.delete(key);
        const bdKey = acc.header.bluetoothAddress
          .map((b) => b.toString(16).padStart(2, '0'))
          .join(':');
        if (seenBdAddrs.has(bdKey)) return; // receiver 会反复重播同一台设备
        seenBdAddrs.add(bdKey);
        finalized.push({
          bluetoothAddress: acc.header.bluetoothAddress,
          productId: acc.header.productId,
          name: acc.name,
          authMethod: acc.header.authMethod,
          deviceType: acc.header.deviceType,
        });
      }
    }
  }

  /**
   * 智能切换：
   *   - 收集 DISCOVERY_COLLECT_WINDOW_MS（从第一台被发现算起）
   *   - 窗口结束时：仅 1 台 → auto；≥2 台 → 让 UI 选
   *   - 收到 0x53 错误或 signal 取消时立即返回
   *   - 总 timeoutMs 内没设备 → 超时
   */
  private async awaitDiscoveryDecision(
    getFinalized: () => DiscoveredDevice[],
    getFirstSeenAt: () => number,
    getDiscoveryError: () => Error | null,
    timeoutMs: number,
    hooks: PairingHooks | undefined,
    signal: AbortSignal | undefined,
  ): Promise<DiscoveredDevice | null> {
    const deadline = performance.now() + timeoutMs;
    for (;;) {
      if (signal?.aborted) throw new HidppAbort();
      const err = getDiscoveryError();
      if (err) throw err;
      const now = performance.now();
      const finalized = getFinalized();
      const firstSeenAt = getFirstSeenAt();
      const windowClosed = firstSeenAt > 0 && now - firstSeenAt >= DISCOVERY_COLLECT_WINDOW_MS;
      if (windowClosed && finalized.length > 0) {
        if (finalized.length === 1) return finalized[0];
        // 多台，让 UI 选
        if (!hooks?.onDiscovered) return finalized[0]; // 没 UI 回调就取第一台
        const pick = await this.raceAbort(hooks.onDiscovered(finalized.slice()), signal);
        if (pick === 'auto') return finalized[0];
        return pick;
      }
      if (now >= deadline) return null;
      await this.sleepAbortable(100, signal);
    }
  }

  private async pairDiscovered(
    dev: DiscoveredDevice,
    hooks?: PairingHooks,
    signal?: AbortSignal,
  ): Promise<PairedDevice> {
    if (signal?.aborted) throw new HidppAbort();
    // pair-status / passkey 订阅
    // authMethod=1（键盘）：0x4D 的 digits 是让用户在键盘上敲入的 6 位数字
    // authMethod=2（鼠标）：0x4D 的 digits 编码 ≥10 位左右键点击序列，需转换成 L/R 显示给用户
    const off: (() => void)[] = [];
    off.push(
      this.transport.subscribe((msg) => {
        if (msg.deviceIdx !== DEVICE_IDX_RECEIVER) return;
        if (msg.subId === NOTIF_BLEPP_PASSKEY) {
          const { digits } = parseBleppPasskey(msg.params);
          const clickSequence =
            dev.authMethod === AUTH_METHOD.PASSKEY_EMULATION_2_BUTTON
              ? passkeyDigitsToClickSequence(digits)
              : undefined;
          hooks?.onPasskey?.({ digits, authMethod: dev.authMethod, clickSequence });
        } else if (msg.subId === NOTIF_BLEPP_PASSKEY_KEY) {
          const { keyCode, bluetoothAddress } = parseBleppPasskeyProgress(msg.params);
          if (!sameBluetoothAddress(bluetoothAddress, dev.bluetoothAddress)) return;
          hooks?.onPasskeyProgress?.({ keyCode });
        }
      }),
    );

    const auth = dev.authMethod;
    // passkey 熵位数（非超时秒数）：鼠标 2-button = 10 bit（10 击），键盘 passkey = 20 bit（6 位十进制数字）
    const entropyBits = auth === AUTH_METHOD.PASSKEY_EMULATION_2_BUTTON ? 10 : 20;
    const [b0, b1, b2, b3, b4, b5] = dev.bluetoothAddress;
    // SET_LONG 0xC1: action=PAIR, reserved=0, BD[0..5], auth, entropyBits, reserved*6
    // BLEPP 配对通过独立 0x54 通知渠道反馈最终成败，直接 sendReport + 等 0x54 或 0x8F 错误帧。
    const params = [
      REG_BLEPP_DEVICE_PAIRING,
      BLEPP_PAIRING_ACTION.PAIR,
      0x00,
      b0,
      b1,
      b2,
      b3,
      b4,
      b5,
      auth,
      entropyBits,
      0,
      0,
      0,
      0,
      0,
      0,
    ];
    const payload = encode(DEVICE_IDX_RECEIVER, SUB_SET_LONG_REGISTER, params, true);

    let finishedOnHardware = false;
    // 完成/失败判定：等 0x54，或者短 ERROR 帧
    const done = new Promise<PairedDevice>((resolve, reject) => {
      const un = this.transport.subscribe((msg) => {
        if (msg.deviceIdx !== DEVICE_IDX_RECEIVER) return;
        // 错误：SUB_ERROR 且 params[0]=原 subId, params[1]=register
        if (msg.subId === SUB_ERROR && msg.params[0] === SUB_SET_LONG_REGISTER && msg.params[1] === REG_BLEPP_DEVICE_PAIRING) {
          finishedOnHardware = true;
          un();
          reject(new HidppError(`Bolt pair rejected: HID++ error 0x${msg.params[2]?.toString(16)}`, msg.params[2]));
          return;
        }
        if (msg.subId !== NOTIF_BLEPP_PAIRING_STATUS) return;
        const st = parseBleppPairingStatus(msg.params);
        if (!sameBluetoothAddress(st.bluetoothAddress, dev.bluetoothAddress)) return;
        if (st.status === BLEPP_STATUS.STARTED) return; // 中间态：pair 已启动，firmware 正在跟设备握手
        finishedOnHardware = true;
        un();
        // 从 STARTED 转出的终态中，errorCode=NO_ERROR 视为配对成功，否则失败
        if (st.errorCode === BLEPP_ERROR.NO_ERROR) {
          resolve({
            index: st.slot,
            name: dev.name,
            wpid: dev.productId.toString(16).padStart(4, '0'),
            deviceKind:
              dev.authMethod === AUTH_METHOD.PASSKEY
                ? 'keyboard'
                : dev.authMethod === AUTH_METHOD.PASSKEY_EMULATION_2_BUTTON
                  ? 'mouse'
                  : undefined,
          });
        } else {
          reject(new HidppError(`Bolt pair failed: status=${st.status} err=${st.errorCode}`, st.errorCode));
        }
      });
      off.push(un);
    });

    try {
      await this.transport.device.sendReport(REPORT_ID_LONG, payload);
      // 给一个宽裕的整体超时（passkey 键盘用户敲完最多 60s）
      return await this.raceAbort(this.withTimeout(done, 60_000, 'Bolt pair status timeout'), signal);
    } finally {
      off.forEach((f) => f());
      // 若客户端超时或用户主动取消而硬件尚未终态，发 CANCEL 避免收发器卡在配对态
      if (!finishedOnHardware) {
        const cancelPayload = encode(
          DEVICE_IDX_RECEIVER,
          SUB_SET_LONG_REGISTER,
          [REG_BLEPP_DEVICE_PAIRING, BLEPP_PAIRING_ACTION.CANCEL, 0, b0, b1, b2, b3, b4, b5, 0, 0, 0, 0, 0, 0, 0, 0],
          true,
        );
        await this.transport.device.sendReport(REPORT_ID_LONG, cancelPayload).catch(() => {});
      }
    }
  }

  async listPaired(): Promise<PairedDevice[]> {
    await this.open();
    const out: PairedDevice[] = [];
    // Bolt 用 0x60+slot 读名探测槽位占用（空槽返回 HID++ ERROR），并尝试读 0x50+slot 补充 WPID 与设备类型
    for (let slot = 1; slot <= MAX_SLOTS; slot++) {
      try {
        const name = await this.readBoltDeviceName(slot);
        if (!name) continue; // 有 slot 但名字空，视为未占用
        const info = await this.readBoltPairingInfo(slot).catch(() => null);
        out.push({
          index: slot,
          name,
          wpid: info && info.wpid ? info.wpid.toString(16).padStart(4, '0') : '',
          deviceKind: info ? boltDeviceKind(info.deviceType) : undefined,
        });
      } catch (e) {
        if (e instanceof HidppError) continue; // 空 slot：预期
        throw e;
      }
    }
    return out;
  }

  /** Bolt 槽位配对信息：0xB5 sub-addr 0x50+slot（slot 1 → 0x51），返回小端 WPID 与设备类型 */
  private async readBoltPairingInfo(slot: number): Promise<{ wpid: number; deviceType: number }> {
    const subAddr = 0x50 + slot;
    const resp = await this.transport.registerRequest(
      DEVICE_IDX_RECEIVER,
      SUB_GET_LONG_REGISTER,
      REG_PAIRING_INFO,
      [subAddr],
      { subRegister: subAddr },
    );
    return parseBoltPairingInfo(resp.params);
  }

  async unpair(index: number): Promise<void> {
    await this.open();
    // 等待固件 ACK / 错误响应，避免上层立即 listPaired() 读到尚未擦除的旧槽位
    await this.transport.registerRequest(
      DEVICE_IDX_RECEIVER,
      SUB_SET_LONG_REGISTER,
      REG_BLEPP_DEVICE_PAIRING,
      [BLEPP_PAIRING_ACTION.UNPAIR, index & 0xff],
      { long: true },
    );
  }

  /**
   * Bolt 设备名读取：0xB5 sub-addr 0x60+slot（slot 1-based，slot 1 → 0x61），
   * 请求携第二字节 pageIdx（从 1 起递增），支持多页拼接
   * 响应：params[0]=0xB5(reg echo), params[1]=sub-addr echo, params[2]=pageIdx echo, params[3]=nameLength (仅 page 1), params[4..]=chunk (page 1) / params[3..]=chunk (page ≥2)
   */
  private async readBoltDeviceName(slot: number): Promise<string> {
    const subAddr = 0x60 + slot; // 1-based
    let totalLength = 0;
    const chunks: Uint8Array[] = [];
    let pageIdx = 1;
    // safety cap：设备名通常 ≤ 3 页
    while (pageIdx <= 4) {
      const resp = await this.transport.registerRequest(
        DEVICE_IDX_RECEIVER,
        SUB_GET_LONG_REGISTER,
        REG_PAIRING_INFO,
        [subAddr, pageIdx],
        { subRegister: subAddr },
      );
      if (pageIdx === 1) {
        totalLength = resp.params[3] ?? 0;
        if (totalLength === 0) return '';
        chunks.push(resp.params.subarray(4));
      } else {
        chunks.push(resp.params.subarray(3));
      }
      const collected = chunks.reduce((n, c) => n + c.length, 0);
      if (collected >= totalLength) break;
      pageIdx++;
    }
    const buf = new Uint8Array(totalLength);
    let off = 0;
    for (const c of chunks) {
      const take = Math.min(c.length, totalLength - off);
      buf.set(c.subarray(0, take), off);
      off += take;
      if (off >= totalLength) break;
    }
    return new TextDecoder('utf-8', { fatal: false }).decode(buf).replace(/\0+$/, '').trim();
  }

  private withTimeout<T>(p: Promise<T>, ms: number, msg: string): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const t = setTimeout(() => reject(new HidppTimeout(msg)), ms);
      p.then(
        (v) => {
          clearTimeout(t);
          resolve(v);
        },
        (e) => {
          clearTimeout(t);
          reject(e);
        },
      );
    });
  }

  private raceAbort<T>(p: Promise<T>, signal?: AbortSignal): Promise<T> {
    if (!signal) return p;
    if (signal.aborted) return Promise.reject(new HidppAbort());
    return new Promise<T>((resolve, reject) => {
      const onAbort = () => reject(new HidppAbort());
      signal.addEventListener('abort', onAbort, { once: true });
      p.then(
        (v) => {
          signal.removeEventListener('abort', onAbort);
          resolve(v);
        },
        (e) => {
          signal.removeEventListener('abort', onAbort);
          reject(e);
        },
      );
    });
  }

  private sleepAbortable(ms: number, signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) return Promise.reject(new HidppAbort());
    return new Promise<void>((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(t);
        reject(new HidppAbort());
      };
      const t = setTimeout(() => {
        signal?.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      signal?.addEventListener('abort', onAbort, { once: true });
    });
  }
}
