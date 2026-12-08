#!/usr/bin/env node
// HID++ & BLEPP codec 单元测试：encode/decode round-trip、响应匹配、Unifying/Bolt 报文解析
import {
  REPORT_ID_SHORT,
  REPORT_ID_LONG,
  DEVICE_IDX_RECEIVER,
  SUB_SET_REGISTER,
  SUB_GET_LONG_REGISTER,
  SUB_ERROR,
  REG_PAIRING_LOCK,
  REG_PAIRING_INFO,
  PAIRING_OPEN_LOCK,
  NOTIF_BLEPP_DISCOVERY,
  NOTIF_BLEPP_PASSKEY,
  NOTIF_BLEPP_PASSKEY_KEY,
  NOTIF_BLEPP_DISCOVERY_STATUS,
  NOTIF_BLEPP_PAIRING_STATUS,
  encode,
  decode,
  matchesRegisterResponse,
  wpidFromConnectNotification,
  isConnectNotificationLinkEstablished,
  parseUnifyingPairingInfo,
  parseBoltPairingInfo,
  parseUnifyingDeviceName,
  parseBleppDiscoveryHeader,
  parseBleppDiscoveryNameChunk,
  parseBleppDiscoveryStatus,
  parseBleppPairingStatus,
  parseBleppPasskey,
  parseBleppPasskeyProgress,
  passkeyDigitsToClickSequence,
} from '../src/components/PairingWidget/protocol/codec.js';
import {
  HIDPP20_ERROR_SUB_ID,
  makeCommandByte,
  matchHidpp20Response,
  decodeUnifiedBattery,
  decodeBatteryLevel,
  decodeBatteryVoltage,
  decodeDpiList,
  decodeSensorDpi,
  encodeSetDpiParams,
  decodeWheelStatus,
} from '../src/components/LogitechStatusWidget/protocol/hidpp20-codec.js';

let failed = 0;
function check(name, cond) {
  if (cond) {
    console.log(`  [ok] ${name}`);
  } else {
    console.error(`  [FAIL] ${name}`);
    failed++;
  }
}

// 1. 短报文编码：payload 6 字节（不含 report id），字段就位
{
  const buf = encode(DEVICE_IDX_RECEIVER, SUB_SET_REGISTER, [REG_PAIRING_LOCK, PAIRING_OPEN_LOCK, 0x00, 30]);
  check('short encode length = 6', buf.length === 6);
  check('short encode fields', buf[0] === 0xff && buf[1] === 0x80 && buf[2] === 0xb2 && buf[3] === 0x01 && buf[5] === 30);
}

// 2. 长报文编码：payload 19 字节
{
  const buf = encode(0x01, SUB_GET_LONG_REGISTER, [0xb5, 0x40], true);
  check('long encode length = 19', buf.length === 19);
  check('long encode zero-padded', buf[4] === 0 && buf[18] === 0);
}

// 3. 超长参数抛错
{
  let threw = false;
  try { encode(0xff, 0x80, [1, 2, 3, 4, 5]); } catch { threw = true; }
  check('short params overflow throws', threw);
}

// 4. round-trip：encode → decode 字段一致
{
  const buf = encode(0x02, 0x41, [0x04, 0x10, 0x2a, 0x40]);
  const msg = decode(REPORT_ID_SHORT, buf);
  check('round-trip deviceIdx/subId', msg.deviceIdx === 0x02 && msg.subId === 0x41);
  check('round-trip params', msg.params[0] === 0x04 && msg.params[1] === 0x10 && msg.params[2] === 0x2a && msg.params[3] === 0x40);
}

// 5. 响应匹配：正常响应 + subRegister 过滤 + 错误响应都命中，异类不命中
{
  const ok = decode(REPORT_ID_SHORT, encode(0xff, SUB_SET_REGISTER, [0xb2, 0, 0, 0]));
  const err = decode(REPORT_ID_SHORT, encode(0xff, SUB_ERROR, [SUB_SET_REGISTER, 0xb2, 0x03, 0]));
  const other = decode(REPORT_ID_SHORT, encode(0xff, SUB_SET_REGISTER, [0x00, 0, 0, 0]));
  const page1 = decode(REPORT_ID_LONG, encode(0xff, SUB_GET_LONG_REGISTER, [REG_PAIRING_INFO, 0x20], true));
  const page2 = decode(REPORT_ID_LONG, encode(0xff, SUB_GET_LONG_REGISTER, [REG_PAIRING_INFO, 0x21], true));
  const errB5 = decode(REPORT_ID_SHORT, encode(0xff, SUB_ERROR, [SUB_GET_LONG_REGISTER, REG_PAIRING_INFO, 0x08, 0]));
  check('match normal response', matchesRegisterResponse(ok, 0xff, SUB_SET_REGISTER, 0xb2));
  check('match error response', matchesRegisterResponse(err, 0xff, SUB_SET_REGISTER, 0xb2));
  check('reject other register', !matchesRegisterResponse(other, 0xff, SUB_SET_REGISTER, 0xb2));
  check('reject other deviceIdx', !matchesRegisterResponse(ok, 0x01, SUB_SET_REGISTER, 0xb2));
  check('match subRegister', matchesRegisterResponse(page1, 0xff, SUB_GET_LONG_REGISTER, REG_PAIRING_INFO, 0x20));
  check('reject other subRegister', !matchesRegisterResponse(page2, 0xff, SUB_GET_LONG_REGISTER, REG_PAIRING_INFO, 0x20));
  check('match error even with subRegister', matchesRegisterResponse(errB5, 0xff, SUB_GET_LONG_REGISTER, REG_PAIRING_INFO, 0x20));
}

// 6. 0x41 通知 WPID 解析（little-endian 位于 params[2..3]）及链路建立判断
{
  // 真机帧示例：PRO X Wireless (WPID 0x4093), protocol=0x0F, flags=0x32 (bit6=0 建立)
  const connected = decode(REPORT_ID_SHORT, encode(0x01, 0x41, [0x0f, 0x32, 0x93, 0x40]));
  const disconnected = decode(REPORT_ID_SHORT, encode(0x01, 0x41, [0x04, 0x42, 0x82, 0x40]));
  check('0x41 wpid parse (little-endian params[2..3])', wpidFromConnectNotification(connected.params) === 0x4093);
  check('0x41 link established flag', isConnectNotificationLinkEstablished(connected.params) === true);
  check('0x41 link disconnected flag (0x40 bit)', isConnectNotificationLinkEstablished(disconnected.params) === false);
}

// 7. Unifying 0xB5 0x20+slot 配对信息解析（params[0]=0xB5, [1]=0x20, [2]=destId, [3]=interval, [4]=msb, [5]=lsb）
{
  const resp = decode(
    REPORT_ID_LONG,
    encode(0xff, SUB_GET_LONG_REGISTER, [REG_PAIRING_INFO, 0x20, 0x01, 0x08, 0x40, 0x82, 0x00, 0x00, 0x02], true),
  );
  const info = parseUnifyingPairingInfo(resp.params);
  check('unifying pairing info wpid', info.wpid === 0x4082);
  check('unifying pairing info deviceType', info.deviceType === 0x02);

  // Bolt 0xB5 0x50+slot 配对信息（params[0]=0xB5, [1]=0x51, [2]=flags/deviceType, [3]=lsb, [4]=msb）
  const boltResp = decode(
    REPORT_ID_LONG,
    encode(0xff, SUB_GET_LONG_REGISTER, [REG_PAIRING_INFO, 0x51, 0x22, 0x34, 0xb0, 0x11, 0x22, 0x33, 0x44], true),
  );
  const boltInfo = parseBoltPairingInfo(boltResp.params);
  check('bolt pairing info wpid (little-endian)', boltInfo.wpid === 0xb034);
  check('bolt pairing info deviceType', boltInfo.deviceType === 0x02);
}

// 8. Unifying 0xB5 0x40+slot 设备名解析（params[0]=0xB5, [1]=0x40, [2]=len, [3..]=ASCII）
{
  const nameBytes = Array.from(new TextEncoder().encode('MX Master 3'));
  const resp = decode(
    REPORT_ID_LONG,
    encode(0xff, SUB_GET_LONG_REGISTER, [REG_PAIRING_INFO, 0x40, nameBytes.length, ...nameBytes], true),
  );
  check('unifying device name parse', parseUnifyingDeviceName(resp.params) === 'MX Master 3');
}

// 9. BLEPP (Bolt) 通知解析
{
  // 0x4F header (part 0)
  const hdrMsg = decode(
    REPORT_ID_LONG,
    encode(
      0xff,
      NOTIF_BLEPP_DISCOVERY,
      [0x00, 0x07, 0x00, 0x01, 0x02, 0x34, 0xb0, 0xaa, 0xbb, 0xcc, 0xdd, 0xee, 0xff, 0x00, 0x05, 0x02],
      true,
    ),
  );
  const h = parseBleppDiscoveryHeader(hdrMsg.params);
  check('blepp discovery header', h.notifCounter === 7 && h.part === 0 && h.productId === 0xb034 && h.authMethod === 2);

  // 0x4F name chunks (part 1 + part 2)
  const part1 = parseBleppDiscoveryNameChunk(
    decode(REPORT_ID_LONG, encode(0xff, NOTIF_BLEPP_DISCOVERY, [0x00, 0x07, 0x01, 12, ...Array.from(new TextEncoder().encode('MX Master 3S'))], true)).params,
  );
  check('blepp discovery name part1', part1.notifCounter === 7 && part1.part === 1 && part1.nameLength === 12);

  // 0x53 discovery status
  const ds = parseBleppDiscoveryStatus(decode(REPORT_ID_SHORT, encode(0xff, NOTIF_BLEPP_DISCOVERY_STATUS, [2, 1, 0, 0])).params);
  check('blepp discovery status', ds.status === 2 && ds.errorCode === 1);

  // 0x54 pairing status
  const ps = parseBleppPairingStatus(
    decode(REPORT_ID_LONG, encode(0xff, NOTIF_BLEPP_PAIRING_STATUS, [2, 0, 1, 2, 3, 4, 5, 6, 3], true)).params,
  );
  check('blepp pairing status', ps.status === 2 && ps.errorCode === 0 && ps.slot === 3 && ps.bluetoothAddress[5] === 6);

  // 0x4D passkey + 0x4E progress
  const pk = parseBleppPasskey(
    decode(REPORT_ID_LONG, encode(0xff, NOTIF_BLEPP_PASSKEY, [6, ...Array.from('000433', (c) => c.charCodeAt(0))], true)).params,
  );
  check('blepp passkey digits', pk.digits === '000433');
  const prog = parseBleppPasskeyProgress(
    decode(REPORT_ID_LONG, encode(0xff, NOTIF_BLEPP_PASSKEY_KEY, [1, 0xaa, 0xbb, 0xcc, 0xdd, 0xee, 0xff], true)).params,
  );
  check('blepp passkey progress', prog.keyCode === 1 && prog.bluetoothAddress[0] === 0xaa);
}

// 10. Bolt 鼠标 2-button passkey 点击序列转换（含边界和脏字符兜底）
{
  check('click sequence < 1024 padded to 10', passkeyDigitsToClickSequence('000433') === 'LRRLRRLLLR');
  check('click sequence >= 1024 keeps full bits', passkeyDigitsToClickSequence('1024') === 'RLLLLLLLLLL');
  check('click sequence sanitizes non-digits', passkeyDigitsToClickSequence('000433\0 ') === 'LRRLRRLLLR');
  check('click sequence empty fallback', passkeyDigitsToClickSequence('') === 'LLLLLLLLLL');
}

// 11. HID++ 2.0 电量 / DPI / SmartShift 编解码
{
  const cmd = makeCommandByte(0x01);
  const okMsg = decode(REPORT_ID_LONG, encode(0x01, 0x06, [cmd, 85, 0x00, 0x01], true));
  const errMsg = decode(REPORT_ID_LONG, encode(0x01, HIDPP20_ERROR_SUB_ID, [0x06, cmd, 0x02], true));
  check('hidpp20 match ok', matchHidpp20Response(okMsg, 0x01, 0x06, 0x01).matched === true);
  check('hidpp20 match error', matchHidpp20Response(errMsg, 0x01, 0x06, 0x01).errorCode === 0x02);

  const uBat = decodeUnifiedBattery(okMsg.params);
  check('hidpp20 unified battery', uBat?.percentage === 85 && uBat.isCharging === true);
  const lBat = decodeBatteryLevel(decode(REPORT_ID_SHORT, encode(0x01, 0x05, [makeCommandByte(0), 60, 0, 0])).params);
  check('hidpp20 level battery', lBat?.percentage === 60 && lBat.isCharging === false);
  const vBat = decodeBatteryVoltage(decode(REPORT_ID_SHORT, encode(0x01, 0x05, [makeCommandByte(0), 0x0f, 0x95, 0x80])).params);
  check('hidpp20 voltage battery', vBat != null && vBat.percentage >= 75 && vBat.isCharging === true);

  // DPI range: [200, 0xE032(step=50), 8000]
  const dpiListMsg = decode(
    REPORT_ID_LONG,
    encode(0x01, 0x08, [makeCommandByte(1), 0x00, 0x00, 0xc8, 0xe0, 0x32, 0x1f, 0x40, 0x00, 0x00], true),
  );
  const cap = decodeDpiList(dpiListMsg.params);
  check('hidpp20 dpi range', cap?.min === 200 && cap.max === 8000 && cap.step === 50 && cap.discrete === null);

  const curDpiMsg = decode(
    REPORT_ID_LONG,
    encode(0x01, 0x08, [makeCommandByte(2), 0x00, 0x06, 0x40, 0x03, 0xe8], true),
  );
  const curDpi = decodeSensorDpi(curDpiMsg.params);
  check('hidpp20 current/default dpi', curDpi?.current === 1600 && curDpi.defaultDpi === 1000);
  const setParams = encodeSetDpiParams(2400);
  check('hidpp20 encode set dpi', setParams[0] === 0 && setParams[1] === 0x09 && setParams[2] === 0x60);

  const wheelMsg = decode(REPORT_ID_SHORT, encode(0x01, 0x09, [makeCommandByte(0), 0x02, 0x10, 0x10]));
  const wheel = decodeWheelStatus(wheelMsg.params);
  check('hidpp20 wheel status', wheel?.mode === 2 && wheel.autoDisengage === 0x10 && wheel.third === 0x10);
}

if (failed > 0) {
  console.error(`\n${failed} 个断言失败`);
  process.exit(1);
}
console.log('\n[ok] hidpp codec 全部通过');
