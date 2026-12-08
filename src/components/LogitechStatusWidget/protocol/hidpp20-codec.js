// HID++ 2.0 纯函数编解码 — 无浏览器依赖，可直接被 Node 单元测试
// 依据：Logitech 公开 HID++ 2.0 Feature 规范（0x0000 / 0x0005 / 0x1000 / 0x1001 / 0x1004 / 0x2201 / 0x2110 / 0x2111）
// 与 linguax-app LogitechHIDPPBackend.swift 字节布局逐位对齐。
// 偏移换算：codec.decode 剥离 reportId + deviceIdx + featureIdx(subId)，故 msg.params[i] === wire byte(i + 3)。

export const HIDPP20_SW_ID = 0x0a;
export const HIDPP20_ERROR_SUB_ID = 0xff;
export const HIDPP10_ERROR_SUB_ID = 0x8f;

export const FEATURE_ROOT = 0x0000;
export const FEATURE_DEVICE_NAME = 0x0005;
export const FEATURE_BATTERY_LEVEL = 0x1000;
export const FEATURE_BATTERY_VOLTAGE = 0x1001;
export const FEATURE_UNIFIED_BATTERY = 0x1004;
export const FEATURE_SMARTSHIFT = 0x2110;
export const FEATURE_SMARTSHIFT_ENHANCED = 0x2111;
export const FEATURE_ADJUSTABLE_DPI = 0x2201;

/** 构造 HID++ 2.0 command byte（高 4 位 functionIndex，低 4 位 swId） */
export function makeCommandByte(fnIndex, swId = HIDPP20_SW_ID) {
  return (((fnIndex & 0x0f) << 4) | (swId & 0x0f)) & 0xff;
}

/**
 * 判断入站消息是否匹配指定的 HID++ 2.0 请求（含 0xFF 2.0 错误与 0x8F 1.0 离线错误）
 * @param {{deviceIdx:number, subId:number, params:Uint8Array}} msg
 * @param {number} deviceIdx
 * @param {number} featureIdx
 * @param {number} fnIndex
 * @param {number} [swId]
 * @returns {{matched:boolean, errorCode?:number}}
 */
export function matchHidpp20Response(msg, deviceIdx, featureIdx, fnIndex, swId = HIDPP20_SW_ID) {
  if (msg.deviceIdx !== deviceIdx) return { matched: false };
  const expectedCmd = makeCommandByte(fnIndex, swId);
  if (msg.subId === featureIdx && msg.params[0] === expectedCmd) {
    return { matched: true };
  }
  // HID++ 2.0 错误帧：subId=0xFF, params[0]=origFeatureIdx, params[1]=origCmdByte, params[2]=errorCode
  if (msg.subId === HIDPP20_ERROR_SUB_ID && msg.params[0] === featureIdx && msg.params[1] === expectedCmd) {
    return { matched: true, errorCode: msg.params[2] ?? 0xff };
  }
  // HID++ 1.0 级错误（例如接收器槽位设备休眠离线：subId=0x8F, params[0]=featureIdx, params[1]=cmdByte, params[2]=errCode）
  if (msg.subId === HIDPP10_ERROR_SUB_ID && msg.params[0] === featureIdx && msg.params[1] === expectedCmd) {
    return { matched: true, errorCode: msg.params[2] ?? 0x08 };
  }
  return { matched: false };
}

/**
 * 解析 0x1004 Unified Battery getStatus(fn=1) 响应
 * params[1]=soc(0..100), params[3]=chargingStatus(0=discharging, 1=recharging, 2=almost full, 3=full, 4=slow)
 * @param {Uint8Array} params
 */
export function decodeUnifiedBattery(params) {
  const pct = params[1];
  if (pct == null || pct < 0 || pct > 100) return null;
  const status = params[3] ?? 0;
  return {
    percentage: pct,
    isCharging: status === 1 || status === 2 || status === 4,
    source: 'unified',
  };
}

/**
 * 解析 0x1000 Battery Level Status getStatus(fn=0) 响应
 * params[1]=percentage(0..100), params[3]=chargingStatus(1=recharging, 2=nearly full, 3=full)
 * @param {Uint8Array} params
 */
export function decodeBatteryLevel(params) {
  const pct = params[1];
  if (pct == null || pct < 0 || pct > 100) return null;
  const status = params[3] ?? 0;
  return {
    percentage: pct,
    isCharging: status === 1 || status === 2,
    source: 'level',
  };
}

/**
 * Li-ion 电池电压（mV）线性插值估算电量百分比
 * @param {number} mv
 */
export function mapVoltageToPercentage(mv) {
  if (mv <= 0) return null;
  const table = [
    [4186, 100],
    [4067, 90],
    [3989, 80],
    [3922, 70],
    [3859, 60],
    [3811, 50],
    [3778, 40],
    [3751, 30],
    [3717, 20],
    [3671, 10],
    [3646, 5],
    [3500, 1],
  ];
  if (mv >= table[0][0]) return 100;
  if (mv <= table[table.length - 1][0]) return 1;
  for (let i = 0; i < table.length - 1; i++) {
    const [hiV, hiP] = table[i];
    const [loV, loP] = table[i + 1];
    if (mv <= hiV && mv >= loV) {
      const ratio = (mv - loV) / (hiV - loV);
      return Math.round(loP + ratio * (hiP - loP));
    }
  }
  return 1;
}

/**
 * 解析 0x1001 Battery Voltage getStatus(fn=0) 响应
 * params[1..2]=big-endian mV, params[3] bit7=charging
 * @param {Uint8Array} params
 */
export function decodeBatteryVoltage(params) {
  if (params.length < 3) return null;
  const mv = ((params[1] << 8) | params[2]) >>> 0;
  const pct = mapVoltageToPercentage(mv);
  if (pct === null) return null;
  return {
    percentage: pct,
    isCharging: ((params[3] ?? 0) & 0x80) !== 0,
    voltageMv: mv,
    source: 'voltage',
  };
}

/**
 * 解析 0x2201 getSensorDpiList(fn=1) 响应
 * params[1]=sensorIdx echo, params[2..]=大端 u16 列表，(v >> 13) === 7 为步长标记，0 终止
 * @param {Uint8Array} params
 */
export function decodeDpiList(params) {
  if (params.length < 4) return null;
  const ordered = [];
  const values = [];
  for (let i = 2; i + 1 < params.length; i += 2) {
    const v = ((params[i] << 8) | params[i + 1]) >>> 0;
    if (v === 0) break;
    if ((v >> 13) === 0x07) {
      ordered.push({ isStep: true, val: v & 0x1fff });
    } else {
      ordered.push({ isStep: false, val: v });
      values.push(v);
    }
  }
  if (values.length === 0) return null;
  if (ordered.length === 3 && !ordered[0].isStep && ordered[1].isStep && !ordered[2].isStep) {
    const min = Math.min(ordered[0].val, ordered[2].val);
    const max = Math.max(ordered[0].val, ordered[2].val);
    if (min >= max) return null;
    return { min, max, step: Math.max(1, ordered[1].val), discrete: null };
  }
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  if (sorted.length < 2) return null;
  return {
    min: sorted[0],
    max: sorted[sorted.length - 1],
    step: Math.max(1, sorted[1] - sorted[0]),
    discrete: sorted,
  };
}

/**
 * 解析 0x2201 getSensorDpi(fn=2) 响应
 * params[1]=sensorIdx, params[2..3]=currentDPI (BE), params[4..5]=defaultDPI (BE)
 * @param {Uint8Array} params
 */
export function decodeSensorDpi(params) {
  if (params.length < 6) return null;
  const current = ((params[2] << 8) | params[3]) >>> 0;
  const defaultDpi = ((params[4] << 8) | params[5]) >>> 0;
  if (current === 0) return null;
  return { current, defaultDpi: defaultDpi || current };
}

/** 构造 0x2201 setSensorDpi(fn=3) 参数：[sensorIdx=0, dpiMSB, dpiLSB] */
export function encodeSetDpiParams(dpi) {
  const clamped = Math.max(50, Math.min(Math.round(dpi), 0xffff));
  return [0x00, (clamped >> 8) & 0xff, clamped & 0xff];
}

/**
 * 解析 0x2110 / 0x2111 SmartShift getStatus 响应
 * params[1]=mode (1=freespin, 2=ratchet), params[2]=autoDisengage, params[3]=third
 * @param {Uint8Array} params
 */
export function decodeWheelStatus(params) {
  const mode = params[1];
  if (mode !== 1 && mode !== 2) return null;
  return {
    mode,
    autoDisengage: params[2] ?? 0,
    third: params[3] ?? 0,
  };
}
