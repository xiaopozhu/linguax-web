// Unifying 收发器适配器 — HID++ 1.0 寄存器流程
// 依据：Logitech 公开 HID++ 1.0 规范的 Unifying receiver 章节
//   - REG 0xB2 配对锁（open/close/unpair）
//   - REG 0xB5 配对信息（0x20+slot → WPID；0x40+slot → 设备名）
//   - REG 0x00 通知开关；NOTIF 0x41 设备接入

import {
  DEVICE_IDX_RECEIVER,
  SUB_SET_REGISTER,
  SUB_GET_REGISTER,
  SUB_GET_LONG_REGISTER,
  NOTIF_DEVICE_CONNECT,
  NOTIF_PAIRING_LOCK_STATUS,
  PAIRING_LOCK_ERROR,
  REG_NOTIFICATIONS,
  REG_PAIRING_LOCK,
  REG_PAIRING_INFO,
  PAIRING_OPEN_LOCK,
  PAIRING_CLOSE_LOCK,
  PAIRING_UNPAIR,
  wpidFromConnectNotification,
  isConnectNotificationLinkEstablished,
  parseUnifyingPairingInfo,
  parseUnifyingDeviceName,
} from './codec.js';
import { HidppTransport, HidppError, HidppTimeout } from './hidpp';
import type { PairedDevice, PairedDeviceKind, PairingHooks, ReceiverAdapter } from './receiver-adapter';

function unifyingDeviceKind(deviceType: number): PairedDeviceKind | undefined {
  // HID++ 1.0 device type: 1=keyboard, 2=mouse, 3=numpad, 8=trackball, 9=touchpad
  if (deviceType === 0x01 || deviceType === 0x03) return 'keyboard';
  if (deviceType === 0x02 || deviceType === 0x08 || deviceType === 0x09) return 'mouse';
  return undefined;
}

export class UnifyingAdapter implements ReceiverAdapter {
  readonly kind: ReceiverAdapter['kind'] = 'unifying';
  readonly device: HIDDevice;
  /** Unifying 系列固定 6 个配对槽位；子类（如 Lightspeed）可覆写 */
  readonly maxSlots: number = 6;
  protected transport: HidppTransport;
  private opened = false;

  constructor(device: HIDDevice) {
    this.device = device;
    this.transport = new HidppTransport(device);
  }

  async open(): Promise<void> {
    if (this.opened) return;
    await this.transport.open();
    // 读-改-写 REG 0x00：开启 wireless notifications（byte1 bit0 = 0x01），避免覆写其他已有标志位
    try {
      const cur = await this.transport.registerRequest(
        DEVICE_IDX_RECEIVER,
        SUB_GET_REGISTER,
        REG_NOTIFICATIONS,
      );
      const d0 = cur.params[1] ?? 0;
      const d1 = (cur.params[2] ?? 0) | 0x01;
      const d2 = cur.params[3] ?? 0;
      await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_NOTIFICATIONS, [d0, d1, d2]);
    } catch {
      await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_NOTIFICATIONS, [0x00, 0x01, 0x00]);
    }
    this.opened = true;
  }

  async close(): Promise<void> {
    this.opened = false;
    await this.transport.close();
  }

  async startPairing(timeoutMs: number, _hooks?: PairingHooks, signal?: AbortSignal): Promise<PairedDevice> {
    // Unifying/Lightspeed 走一步开锁流程，不需要 UI hooks
    void _hooks;
    await this.open();
    // 开锁前快照已有槽位的 WPID，避免多槽接收器上已有设备唤醒误触发配对完成
    const existingBySlot = new Map<number, string>();
    if (this.maxSlots > 1) {
      const existing = await this.listPaired().catch(() => []);
      for (const dev of existing) existingBySlot.set(dev.index, dev.wpid);
    }
    // 开锁：action=open, slot=0（自动分配）, timeout 秒
    const timeoutSec = Math.min(0xff, Math.ceil(timeoutMs / 1000));
    await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_PAIRING_LOCK, [
      PAIRING_OPEN_LOCK,
      0x00,
      timeoutSec,
    ]);
    try {
      const notif = await this.transport.waitFor(
        (m) => {
          // 0x4A 配对锁关闭且带错误码时立即结束等待，避免无意义空等 30s
          if (
            m.subId === NOTIF_PAIRING_LOCK_STATUS &&
            m.params[0] !== 1 &&
            (m.params[1] ?? 0) !== PAIRING_LOCK_ERROR.NO_ERROR
          ) {
            return true;
          }
          if (m.subId !== NOTIF_DEVICE_CONNECT) return false;
          if (m.deviceIdx < 1 || m.deviceIdx > this.maxSlots) return false;
          if (!isConnectNotificationLinkEstablished(m.params)) return false;
          if (this.maxSlots > 1) {
            const wpidHex = wpidFromConnectNotification(m.params).toString(16).padStart(4, '0');
            if (existingBySlot.get(m.deviceIdx) === wpidHex) return false;
          }
          return true;
        },
        timeoutMs,
        signal,
      );
      if (notif.subId === NOTIF_PAIRING_LOCK_STATUS) {
        const errCode = notif.params[1] ?? 0;
        if (errCode === PAIRING_LOCK_ERROR.TIMEOUT || errCode === PAIRING_LOCK_ERROR.CONNECT_TIMEOUT) {
          throw new HidppTimeout('Unifying pairing lock timeout');
        }
        throw new HidppError(`Unifying pairing failed (code ${errCode})`, errCode);
      }
      const slot = notif.deviceIdx; // 0x41 通知的 deviceIdx 即新设备槽位
      const wpid = wpidFromConnectNotification(notif.params);
      const name = await this.readDeviceName(slot).catch(() => '');
      return { index: slot, name, wpid: wpid.toString(16).padStart(4, '0') };
    } finally {
      // 无论成败或取消都关锁，避免收发器停留在配对模式
      await this.transport
        .registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_PAIRING_LOCK, [PAIRING_CLOSE_LOCK, 0x00, 0x00])
        .catch(() => {});
    }
  }

  async listPaired(): Promise<PairedDevice[]> {
    await this.open();
    const out: PairedDevice[] = [];
    for (let slot = 1; slot <= this.maxSlots; slot++) {
      try {
        // GET_LONG 0xB5, p0 = 0x20 + (slot-1)：pairing info；WPID 位于响应 params[4..5]
        const subAddr = 0x20 + (slot - 1);
        const info = await this.transport.registerRequest(
          DEVICE_IDX_RECEIVER,
          SUB_GET_LONG_REGISTER,
          REG_PAIRING_INFO,
          [subAddr],
          { long: false, subRegister: subAddr },
        );
        const { wpid, deviceType } = parseUnifyingPairingInfo(info.params);
        if (wpid === 0) continue;
        const name = await this.readDeviceName(slot).catch(() => '');
        out.push({
          index: slot,
          name,
          wpid: wpid.toString(16).padStart(4, '0'),
          deviceKind: unifyingDeviceKind(deviceType),
        });
      } catch (e) {
        // 空槽位收发器返回错误 —— 属预期，跳过
        if (e instanceof HidppError) continue;
        throw e;
      }
    }
    return out;
  }

  async unpair(index: number): Promise<void> {
    await this.open();
    await this.transport.registerRequest(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, REG_PAIRING_LOCK, [
      PAIRING_UNPAIR,
      index & 0xff,
      0x00,
    ]);
  }

  /** GET_LONG 0xB5, p0 = 0x40 + (slot-1)：设备名。params[2] 为长度，params[3..] 为 UTF-8/ASCII */
  protected async readDeviceName(slot: number): Promise<string> {
    const subAddr = 0x40 + (slot - 1);
    const resp = await this.transport.registerRequest(
      DEVICE_IDX_RECEIVER,
      SUB_GET_LONG_REGISTER,
      REG_PAIRING_INFO,
      [subAddr],
      { long: false, subRegister: subAddr },
    );
    return parseUnifyingDeviceName(resp.params);
  }
}
