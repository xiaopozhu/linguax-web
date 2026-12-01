---
title: 指针速度与硬件 DPI
description: "在 LinguaX 中为任意鼠标配置按设备保存的 Pointer Speed，并直接控制兼容罗技鼠标的 HID++ 硬件 DPI 与 SmartShift 滚轮模式。"
image: /img/linguax-mouse.png
keywords:
  - Mac 鼠标指针速度
  - Mac 罗技硬件 DPI
  - Mac 按设备鼠标速度
  - Mac 罗技 SmartShift 无需 Options
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 指针速度与硬件 DPI

macOS 对所有接入的鼠标只提供一条共享的跟踪速度滑块。LinguaX 在 **Mouse → Pointer & Scroll → DEVICE** 中将**软件层 Pointer Speed**（适用于任意鼠标，按设备独立保存）与**硬件 DPI** 及 **SmartShift**（通过 HID++ 直接控制兼容罗技鼠标——无需 Logi Options+ 或 G HUB）清晰拆分开来。

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 Pointer & Scroll → DEVICE 中 MX Master 3S 独立的 Pointer Speed 与硬件 DPI 滑块"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Pointer Speed、硬件 DPI 与 macOS 系统设置的区别

三者处于不同层级，厘清边界能避免互相打架：

| 控制项 | 所在位置 | 作用域 | 实际改动内容 |
| --- | --- | --- | --- |
| **Pointer Speed** | LinguaX **Mouse → Pointer & Scroll → DEVICE**（`0.1` – `5.0`，默认 `1.0`） | **按设备**（任意 USB / 蓝牙鼠标） | 直接写入 macOS 底层 `HIDMouseAcceleration` 跟踪响应，实时生效无需重启 |
| **硬件 DPI** | LinguaX **Mouse → Pointer & Scroll → DEVICE**（兼容罗技鼠标可见） | **按设备**（罗技 HID++：蓝牙、Bolt、Unifying、Lightspeed 及有线 G 系列） | 直接修改鼠标硬件传感器的原生 DPI 分辨率 |
| **macOS 指针加速** | macOS **系统设置 → 鼠标 → 高级…**（macOS 14 Sonoma 及更高版本） | macOS 全局设置 | 开启或关闭 macOS 原生指针加速曲线 |

:::important Pointer Speed 并非关闭指针加速的开关
**Pointer Speed** 提供了比 macOS 系统「跟踪速度」更宽的调节范围，但本身并**不会**关闭 macOS 的指针加速曲线。如果你想要线性 1:1 追踪，请参阅[在 Mac 上关闭鼠标加速](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)。
:::

## 按设备保存的 Pointer Speed

每只鼠标都会自动记住自己的 **Pointer Speed** 数值：

- 办公桌上的高敏主力鼠和随身便携鼠各自保留独立设置——鼠标一连上，LinguaX 就会自动套用已保存的数值，无需手动切配置。
- 拖动滑块实时生效，无需重启应用。
- **同款双设备提示：** 两只完全同型号的鼠标（USB/BLE VID:PID 完全相同）会共享同一份设备配置。

```mermaid
flowchart TD
    C[鼠标连接或唤醒] --> E{该设备是否存在<br/>已保存配置？}
    E -- 是 --> A[应用已保存的 Pointer Speed<br/>如支持则同时恢复罗技硬件 DPI]
    E -- 否 --> D[应用默认 Pointer Speed 1.0<br/>保留设备当前 DPI]
    A --> W[就绪——实时生效无需重启]
    D --> W
```

## 罗技硬件 DPI（无线与有线 G 系列）

连接兼容的罗技鼠标时，**Pointer & Scroll → DEVICE** 中的 **Pointer Speed** 正下方会出现一条独立的 **DPI** 滑块：

- **连接方式支持：** 全面支持 **蓝牙**、**Bolt / Unifying / LIGHTSPEED** 接收器以及**有线 USB 罗技 G 系列**鼠标（如 G502 HERO）。
- **休眠/唤醒自动恢复：** Mac 从休眠唤醒、Easy-Switch 切换通道或接收器重连后，自动重新写入已保存的 DPI。
- **恢复硬件默认：** 点击 **ACTIONS** 中的 **Reset Defaults**，会将兼容罗技鼠标恢复至设备上报的硬件默认 DPI。

### 调校建议：让硬件 DPI 与 Pointer Speed 配合得更干净

1. 如果鼠标支持硬件 **DPI**，**先调 DPI** 匹配你的显示器（例如 27 寸 4K/5K 外接屏常用 `1,000`–`1,600` DPI，MacBook 内置屏常用 `800`–`1,200` DPI）。
2. 先把 **Pointer Speed** 保持在 `1.0`，仅在需要细微手感补偿时再小幅上下微调。

## 罗技 SmartShift（切换滚轮模式）

对于配备电磁 MagSpeed / SmartShift 滚轮的兼容罗技鼠标（如 MX Master 3 / 3S / 4 与 MX Anywhere 3 / 3S），无需安装 Logi Options+ 即可直接切换**有刻度（ratchet）**与**无极自由滚动（free-spin）**模式：

1. 打开 **Mouse**，点击想用来切换模式的按键（通常是滚轮后方的 `SM` 槽位，或任意侧键）。
2. 选择手势（例如 `Click`），在动作菜单中选中 **Toggle Scroll Wheel Mode**。

## 相关文档

- [在 Mac 上关闭鼠标加速](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)
- [平滑滚动](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [设备兼容性](/docs/mouse-plus/device-compatibility)
- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
