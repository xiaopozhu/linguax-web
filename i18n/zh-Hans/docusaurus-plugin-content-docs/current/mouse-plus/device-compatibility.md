---
title: 鼠标设备兼容性
sidebar_label: 兼容性概览
description: "了解 LinguaX 如何在 macOS 识别鼠标：USB/蓝牙通用支持、23 款增强识别型号、无线与有线罗技 HID++ 硬件控制及接收器配对。"
keywords:
  - Mac 鼠标无需驱动
  - Logitech HID++ macOS
  - Mac 蓝牙鼠标电量
  - Mac Logi Options+ 替代
  - macOS Logitech 接收器
---

# 鼠标设备兼容性

LinguaX 支持 macOS 上的**任意 USB 或蓝牙鼠标**——无需内核扩展、无需厂商驱动，也无需账号。插上或配对鼠标即可立刻使用平滑滚动、按设备独立保存的 Pointer Speed 与标准按键映射，而 **23 款已识别型号**还会进一步解锁专属按键布局与硬件控制。

## 三档兼容能力对照

| 能力 | 罗技 HID++（无线与有线 G 系列） | VID:PID 配置（非罗技） | Universal HID（任意未列型号） |
| --- | :---: | :---: | :---: |
| 平滑滚动与 Reverse Vertical / Reverse Horizontal | 支持 | 支持 | 支持 |
| 按设备保存的 Pointer Speed | 支持 | 支持 | 支持 |
| 标准按键（`M`、`S1`、`S2`） | 支持 | 支持 | 支持（基于点击） |
| 型号示意图与命名扩展槽位（`T`、`SM`、`WL/WR`、`AR`、`G7–G9`） | 支持（因型号而异） | 支持（因型号而异） | 仅标准槽位 |
| 拇指键（`T`）长按 | 支持 | — | — |
| 硬件 **DPI** 与 **SmartShift** 滚轮模式 | 兼容罗技型号（蓝牙、Bolt、Unifying、Lightspeed 及有线 G 系列） | — | — |
| 电量显示 | 支持（HID++ 与 BLE Battery Service） | 仅 BLE Battery Service | 仅 BLE Battery Service（有线 USB 无电量） |

## 23 款增强识别型号 {#any-mouse-plus-enhanced-recognition-for-23-models}

LinguaX 内置了 **23 款型号**的增强识别列表（与交互式 **[Mac 鼠标兼容性数据库](/tools/mouse-compatibility)** 同步，可在数据库中查询每款型号的 USB ID 与具体可配置槽位）：

- **Logitech（19 款）：** MX Master、MX Master 2S、MX Master 3、MX Master 3S、MX Master 4；MX Anywhere 2、MX Anywhere 2S、MX Anywhere 3、MX Anywhere 3S；M720 Triathlon、M750、M750 L、M850 L（标准版）、M585 / M590、Lift、POP Mouse；G502 X、G502 HERO、G502 Proteus Spectrum、G305 LIGHTSPEED。
- **其他品牌（4 款）：** Microsoft Surface Precision、Razer Viper Ultimate、Razer DeathAdder V3、Apple Magic Mouse 2（识别后有意隐藏——见下文）。

### 值得了解的型号细节

- **Logitech M850 L（标准版，PID `0xB049`）：** 提供四个可配置槽位——中键（`M`）、后退（`S1`）、前进（`S2`），以及顶部 DPI/指针速度键（`T`）。在此型号上 `T` 代表顶部按键，而非拇指托按键。商业版（Business）目前不在识别列表中，且重新映射顶部 DPI 键与硬件 DPI 调节彼此独立。
- **G502 X、G502 HERO 与 G502 Proteus Spectrum：** 提供九个可配置槽位，包括命名的 **G7 / G8 / G9** 键。有线 USB G 系列型号（例如 G502 HERO）支持按键捕获、唤醒恢复以及应用内硬件 **DPI** 调节。
- **G102 LIGHTSYNC：** 目前不在 23 款增强识别列表中。基础滚动、Pointer Speed 与标准按键通过 Universal HID 正常工作；其板载 DPI 键默认由固件处理，不保证可直接重映射。
- **Apple Magic Mouse 2：** 内部识别该型号是为了在设备列表中有意隐藏它——它暴露 **0** 个可映射按键槽位，且 macOS 原生已完整驱动其多点触控表面。
- **MX Ergo、G Pro X Superlight 与 G Pro X Superlight 2：** 不在 23 款识别列表中，因此通过 **Universal HID** 引擎工作（提供平滑滚动、Pointer Speed 与基于点击的侧键映射，不含型号专属扩展槽位）。由于许多 Mac 用户日常使用这几款鼠标，下文仍专门提供了它们的设置指南。

设备通过 VID:PID 与罗技 HID++ / BLE 检测自动识别；若某个未识别变体与已知型号布局一致，也可以使用手动型号绑定选项。

## 分型号 Mac 设置指南

想直接参考自己手头鼠标的专属方案？

- [MX Master 4](/docs/mouse-plus/models/mx-master-4)——8 个可配置槽位，含 **Actions Ring (`AR`)**
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) 与 [MX Master 3](/docs/mouse-plus/models/mx-master-3)——7 个槽位，含拇指键（`T`）、拇指滚轮（`WL/WR`）与 MagSpeed（`SM`）
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) 与 [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3)——轻便差旅布局与 MagSpeed（`SM`）
- [Logi Lift](/docs/mouse-plus/models/logitech-lift)——垂直人体工学鼠标，支持侧键滚轮与顶部 `T` 键
- [Logitech G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) 与 [G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2)——无需 G HUB 的 Universal HID 设置
- [MX Ergo](/docs/mouse-plus/models/mx-ergo)——基于 Universal HID 的轨迹球配置

## 无线接收器、蓝牙与有线连接

无需安装 Logi Options+ 或 G HUB，LinguaX 即可覆盖罗技全部连接方式：

- **Logi Bolt**——MX Master 3S/4、MX Anywhere 3S 与 Lift 使用的新一代安全接收器。
- **Logitech Unifying**——M720、M585/M590 及早期 MX 系列标配的优联接收器。
- **LIGHTSPEED**——G 系列低延迟接收器（G502 X / G305 支持增强 HID++；G Pro X Superlight / Superlight 2 走 Universal HID）。
- **蓝牙（BLE）**——在兼容罗技型号上提供完整 HID++ 支持，具备自动休眠/唤醒恢复与显示器休眠低功耗暂停。
- **有线 USB**——任意有线鼠标开箱即用，包括有线罗技 G 系列的按键捕获与硬件 DPI 调节。

想在不安装厂商软件的情况下配对或解绑罗技 Bolt / Unifying 接收器？可以使用我们的**[网页版罗技接收器配对工具](/tools/pair-logitech-receiver)**（支持 Chrome 与 Edge）。

**你的鼠标不在 23 款列表里？** 仍然可以通过 Universal HID 使用平滑滚动、Pointer Speed 与基于点击的按键映射。如需申请新增型号支持，可将设备名称与诊断日志导出包发送至 [hello@linguax.app](mailto:hello@linguax.app)。

## 相关文档

- [Mac 鼠标兼容性数据库](/tools/mouse-compatibility)
- [指针速度与硬件 DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [macOS 上的 Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)
- [MX Master 3S 脱离 Logi Options+ 配置指南](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)
