export const HIDPP20_SW_ID: number;
export const HIDPP20_ERROR_SUB_ID: number;
export const HIDPP10_ERROR_SUB_ID: number;

export const FEATURE_ROOT: number;
export const FEATURE_DEVICE_NAME: number;
export const FEATURE_BATTERY_LEVEL: number;
export const FEATURE_BATTERY_VOLTAGE: number;
export const FEATURE_UNIFIED_BATTERY: number;
export const FEATURE_SMARTSHIFT: number;
export const FEATURE_SMARTSHIFT_ENHANCED: number;
export const FEATURE_ADJUSTABLE_DPI: number;

export interface Hidpp20Battery {
  percentage: number;
  isCharging: boolean;
  voltageMv?: number;
  source: 'unified' | 'level' | 'voltage';
}

export interface Hidpp20DpiCapability {
  min: number;
  max: number;
  step: number;
  discrete: number[] | null;
}

export interface Hidpp20WheelStatus {
  mode: 1 | 2;
  autoDisengage: number;
  third: number;
}

export function makeCommandByte(fnIndex: number, swId?: number): number;
export function matchHidpp20Response(
  msg: { deviceIdx: number; subId: number; params: Uint8Array },
  deviceIdx: number,
  featureIdx: number,
  fnIndex: number,
  swId?: number,
): { matched: boolean; errorCode?: number };
export function decodeUnifiedBattery(params: Uint8Array): Hidpp20Battery | null;
export function decodeBatteryLevel(params: Uint8Array): Hidpp20Battery | null;
export function mapVoltageToPercentage(mv: number): number | null;
export function decodeBatteryVoltage(params: Uint8Array): Hidpp20Battery | null;
export function decodeDpiList(params: Uint8Array): Hidpp20DpiCapability | null;
export function decodeSensorDpi(params: Uint8Array): { current: number; defaultDpi: number } | null;
export function encodeSetDpiParams(dpi: number): number[];
export function decodeWheelStatus(params: Uint8Array): Hidpp20WheelStatus | null;
