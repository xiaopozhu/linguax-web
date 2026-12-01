---
title: 鼠标问题排查
description: "按症状排查 LinguaX 鼠标问题：滚动卡顿、侧键无响应、手势异常、Pointer Speed 与罗技硬件 DPI、滚轮倾斜及休眠唤醒恢复。"
keywords:
  - Mac 鼠标侧键没反应
  - Mac 平滑滚动失效
  - Mac 鼠标无法识别
  - Mac 罗技 DPI 不生效
---

# 鼠标问题排查

本页按症状归类常见鼠标问题，建议按照 **症状 → 检查项 → 修复步骤** 依次排查。

如果问题恰好出现在刚安装 LinguaX 或升级 macOS 之后，请优先查看 [macOS 权限设置](/docs/troubleshooting/permissions-on-macos)与[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)。

```mermaid
flowchart TD
    S([鼠标症状]) --> T{问题类型？}
    T --> SC[滚动卡顿 / 失效]
    T --> SB[侧键无响应]
    T --> G[手势 / Modifier Hold]
    T --> DP[Pointer Speed / DPI]
    T --> DR[设备未识别]
    SC --> SC1{是否按住了修饰键？<br/>⌘ ⌥ ⌃ ⇧ Fn}
    SC1 -- 是 --> SCF[符合设计——松开修饰键即可]
    SC1 -- 否 --> SC2[检查 APP SCOPE Smooth Scroll 开关<br/>并退出竞争的滚动工具]
    SB --> SB1[检查 Test Gestures 与 APP SCOPE<br/>+ 权限 / 工具冲突]
    G --> G1[检查 0.5 秒长按 / 拖动阈值<br/>与 Modifier Hold 独占规则]
    DP --> DP1[区分 Pointer Speed 与 HID++ DPI<br/>确认当前选中的设备]
    DR --> DR1[对照 23 款列表与 Universal HID<br/>重新连接或手动绑定]
```

## 1. 滚动不平滑或突然停止生效

**检查项：**
- 在 **Mouse → Pointer & Scroll** 中确认 **SMOOTH SCROLL → Enabled** 已开启，且 **APP SCOPE** 中当前前台应用没有单独关闭 Smooth Scroll。
- 在 **General → Permissions** 中确认 **Accessibility** 与 **Input Monitoring** 均显示 **Granted**（macOS 27.3+ 请确认选择了 **Override System Protections**，而非 **Choose Apps**）。
- 确认正在使用的是**鼠标滚轮**——Apple 触控板的滚动事件有意保持原样直通。
- 确认没有按住修饰键（`⌘`、`⌥`、`⌃`、`⇧` 或 `Fn`）——按住任意修饰键暂停平滑滚动是为了保持缩放精准。
- 确认没有其他竞争的滚动工具（Mos、LinearMouse、Mac Mouse Fix、BetterMouse、Logi Options+）同时运行。

**修复步骤：**
1. 将 **SMOOTH SCROLL → Enabled** 关闭再重新开启一次。
2. 在访达或 Safari 等常规应用中测试，排除 **APP SCOPE** 按应用覆盖的影响。
3. 若问题发生在系统休眠唤醒之后，退出并重新打开 LinguaX 一次以刷新事件监听。

## 2. 侧键或拇指键没有反应

**检查项：**
- 在 **Mouse** 中确认该按键槽位确实绑定了动作（同时核对 **Global** 以及 **APP SCOPE** 中的当前应用）。
- 确认右上角 **Pause** 胶囊未处于暂停状态。
- 确认没有其他鼠标工具截胡该按键——点击 **Test Gestures** 下方的 **Buttons or scrolling not working?** 查看冲突说明。

**修复步骤：**
1. 打开 **Mouse → Test Gestures** 并按下实体按键，观察 LinguaX 是否收到了按键事件。
2. 如果 **Test Gestures** 毫无反应，请撤回竞争工具（如 Logi Options+ 或 Mac Mouse Fix）的 Input Monitoring 权限，并重新核对 **General → Permissions**。
3. 针对 **Thumb（`T`）** 槽位，确认鼠标已通过罗技 HID++ 通道识别——拇指键长按需要已识别的罗技 HID++ 型号。

## 3. 手势、Modifier Hold 或侧键滚动行为异常

**检查项：**
- **Long Press** 需要按下并保持静止 **0.5 秒**；提前移动鼠标会转而触发 **Directional Drag**。
- **Modifier Hold** 对所在按键具有独占权（保存后会替换同一槽位上的其他手势），仅支持 **Fn** 及**左/右 Command、Control、Shift、Option**（不支持字母键或空格键）。
- **滚轮倾斜 / 拇指滚轮（`WL` / `WR`）** 仅支持 **Click**；未映射时按住倾斜滚轮可持续平滑滚动。
- **Trackpad Zoom / 侧键滚动：** 必须**同时**按住映射的鼠标按键并滚动滚轮。

**修复步骤：**
1. 在 **Mouse → Test Gestures** 中反复测试长按时长与拖动方向。
2. 拖动时留意屏幕上的模式指示器，若觉得触发偏早或偏晚，可在 **Release / Threshold / Interval** 间切换触发模式。
3. 检查当前应用是否配置了覆盖全局手势的 **APP SCOPE** 规则。

## 4. Pointer Speed 或硬件 DPI 手感不对或被重置

**检查项：**
- **Mouse → Pointer & Scroll → DEVICE** 下的 **Pointer Speed**（`0.1`–`5.0`）与**罗技硬件 DPI** 是两条相互独立的滑块，两者均按设备独立保存。
- 两只完全同型号的鼠标（VID:PID 相同）共享同一份配置。
- 硬件 **DPI** 仅适用于兼容的罗技 HID++ 鼠标（蓝牙、Bolt/Unifying/LIGHTSPEED 接收器及 G502 HERO 等有线罗技 G 系列）。

**修复步骤：**
1. 拖动滑块前，先确认 **Mouse** 页面当前选中的是目标鼠标。
2. 在兼容罗技鼠标上，建议先定好硬件 **DPI**，再微调 **Pointer Speed**。
3. 点击 **ACTIONS** 下的 **Reset Defaults**，可将兼容罗技鼠标恢复为硬件默认 DPI 以及默认 Pointer Speed（`1.0`）。

## 5. 设备未被识别或缺少扩展槽位

**检查项：**
- 在 [Mac 鼠标兼容性数据库](/tools/mouse-compatibility)中查看该型号是否位于 **23 款增强识别列表**内。未列入的鼠标（包括 **MX Ergo**、**G Pro X Superlight / Superlight 2** 以及 **G102 LIGHTSYNC**）走 **Universal HID** 通道（支持平滑滚动、Pointer Speed 与基于点击的标准按键，无型号专属扩展槽位）。
- **Apple Magic Mouse 2** 有 0 个可配置槽位，因此有意从设备列表中隐藏。
- **Logitech M850 L：** 支持标准版（PID `0xB049`，含 `M`、`S1`、`S2` 及代表顶部按键的 `T`）；商业版（Business）不在列表中。

**修复步骤：**
1. 蓝牙鼠标请先点击一次将其唤醒，等待几秒完成 HID++ 能力探测。
2. 若设备列表未刷新，拔插一次 USB 接收器或有线鼠标。
3. 如果罗技鼠标需要与 Bolt 或 Unifying 接收器配对，可使用我们的[网页版罗技接收器配对工具](/tools/pair-logitech-receiver)。

## 6. 休眠唤醒后映射失效

1. Mac 唤醒后等待 2–3 秒让蓝牙鼠标完成回连（显示器休眠期间 LinguaX 会暂停蓝牙轮询以省电，并在唤醒时自动重连）。
2. 若按键依然无响应，退出并重新打开 LinguaX，并核对 **General → Permissions**。

## 仍未解决？

打开 **General → Support → Diagnostics Center**，在面板保持打开的状态下复现一次问题，点击 **Export Diagnostics** 导出日志，附上你的鼠标型号和连接方式（蓝牙 / Bolt / Unifying / LIGHTSPEED / 有线 USB）发送至 **[hello@linguax.app](mailto:hello@linguax.app)**。详见[日志与诊断](/docs/troubleshooting/logs-and-diagnostics)。

## 相关文档

- [macOS 权限设置](/docs/troubleshooting/permissions-on-macos)
- [与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)
- [设备兼容性](/docs/mouse-plus/device-compatibility)
- [日志与诊断](/docs/troubleshooting/logs-and-diagnostics)
