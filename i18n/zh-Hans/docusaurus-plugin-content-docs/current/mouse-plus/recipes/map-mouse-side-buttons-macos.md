---
title: 映射 Mac 鼠标侧键
description: "在 macOS 上为任意 USB 或蓝牙鼠标重映射侧键、拇指键与滚轮倾斜：前进/后退、桌面空间、快捷键及按应用覆盖。"
image: /img/linguax-mouse-settings.png
keywords:
  - macOS 鼠标侧键映射
  - Mac 鼠标按键重映射
  - 如何在 Mac 上映射鼠标按键
  - MX Master 侧键映射 Mac
  - macOS 鼠标手势设置
  - Mac 罗技鼠标侧键
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '在 macOS 上任意鼠标都能重映射侧键吗？', acceptedAnswer: {'@type': 'Answer', text: '可以。基础侧键映射、平滑滚动与 Pointer Speed 无需驱动即可用于任意 USB 或蓝牙鼠标。在此之上，23 款已识别型号（以罗技 MX Master、MX Anywhere、G502、M720、M750、M850 L、Lift 等为主）还会解锁交互式按键示意图、额外命名槽位与 HID++ 硬件控制。'}},
    {'@type': 'Question', name: '为什么鼠标侧键在 macOS 上默认没反应？', acceptedAnswer: {'@type': 'Answer', text: 'macOS 系统除左右键与基础滚轮外，并未内置额外鼠标按键的配置项。厂商套件通常只支持自家品牌，且常伴随账号登录或沉重的后台驻留进程。LinguaX 用一个约 10 MB 的原生应用跨品牌解决按键映射。'}},
    {'@type': 'Question', name: '映射 MX Master 侧键需要安装 Logi Options+ 吗？', acceptedAnswer: {'@type': 'Answer', text: '不需要。LinguaX 通过蓝牙和 Bolt/Unifying 的 HID++ 协议直接与 MX Master 2S/3/3S/4 通信，无需 Logi Options+ 即可映射侧键、拇指键、Scroll Mode、拇指滚轮、硬件 DPI 与 SmartShift。'}},
    {'@type': 'Question', name: '在 Mac 上可以给鼠标按键设置长按或滑动手势吗？', acceptedAnswer: {'@type': 'Answer', text: '可以。大多数按键都支持单击、双击、0.5 秒长按、四向拖动（Release / Threshold / Interval）与 Modifier Hold。其中拇指键（T）长按需要已识别的罗技 HID++ 鼠标，滚轮倾斜槽位（WL/WR）仅支持 Click。'}},
    {'@type': 'Question', name: '系统休眠唤醒或蓝牙重连后，映射还能生效吗？', acceptedAnswer: {'@type': 'Answer', text: '可以。蓝牙鼠标在休眠唤醒或 Easy-Switch 切换通道后会自动恢复，无需重启 LinguaX；有线罗技 G 系列鼠标的映射在唤醒后同样自动恢复。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '如何在 macOS 上映射鼠标侧键',
  description: '使用 LinguaX 在 macOS 上重映射鼠标侧键、拇指键与滚轮倾斜——无需厂商驱动，适用于任意 USB 或蓝牙鼠标。',
  totalTime: 'PT3M',
  step: [
    {'@type': 'HowToStep', name: '安装 LinguaX 并授予权限', text: '安装 LinguaX（约 10 MB 原生 Mac 应用），并在 General → Permissions 中授予 Accessibility 与 Input Monitoring 权限。'},
    {'@type': 'HowToStep', name: '打开 Mouse 并点击按键槽位', text: '点击左侧边栏的 Mouse，在鼠标示意图上选中目标槽位（Side 1–4、Middle、Thumb、Scroll Mode、WL/WR、AR 或 G7–G9）。'},
    {'@type': 'HowToStep', name: '选择手势与动作', text: '选择 Click、Double-Click、Long Press、Directional Drag 或 Modifier Hold，然后绑定 System Feature、启动应用、Media Control、Keyboard Shortcut、Apple Shortcut 或 Toggle Scroll Wheel Mode。'},
    {'@type': 'HowToStep', name: '使用 Test Gestures 验证', text: '点击 Save，在左侧点击 Test Gestures 验证触发正常，再在日常应用中使用后再叠加更多手势。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# 映射 Mac 鼠标侧键

macOS 默认对鼠标上的额外按键视而不见。借助 LinguaX，你可以为**任意 USB 或蓝牙鼠标**重映射侧键、中键、拇指键、滚轮倾斜以及型号专属按键——无需厂商驱动、无需内核扩展、无需强制登录账号，还支持按应用单独定制。

## 支持哪些按键与动作

- **命名槽位：** `Middle (M)`、`Side 1–4 (S1–S4)`、`Thumb (T)`、`Scroll Mode (SM)`、`Wheel Tilt / Thumb Wheel (WL/WR)`、MX Master 4 的 `Actions Ring (AR)`、G502 系列的 `G7 / G8 / G9`，以及 `Extra 1–5`。*（基础功能适用于任意 USB/蓝牙鼠标；交互示意图与扩展槽位覆盖 23 款增强识别型号。）*
- **单键多手势：** **Click**、**Double-Click**、**Long Press**（0.5 秒；`Thumb` 长按需要罗技 HID++）、**Drag Up / Down / Left / Right**（**Release / Threshold / Interval**），以及独占的 **Modifier Hold**（`Fn` 或左/右 `⌘ ⌥ ⌃ ⇧`）。`WL/WR` 仅支持 **Click**。
- **动作分类：** **System Features**、**Apps & Windows**（含 Open Application）、**Document Editing**、**Finder Actions**、**Screenshot & Recording**、**Tabs & Navigation**、**Gestures & Scrolling**（Switch Space、Trackpad Zoom、Scroll Left/Right）、**Developer**、**Media Control**、**Automation**（Apple 快捷指令）、**Toggle Scroll Wheel Mode**（SmartShift），以及 **Keyboard Shortcut**（支持 `Fn` 组合、独立 `Delete`/`Forward Delete` 及区分左右的修饰键）。

## 分步配置

1. 在 **General → Permissions** 中授予 **Accessibility** 与 **Input Monitoring** 权限。
2. 点击左侧边栏的 **Mouse**，在鼠标示意图上点击要设置的按键槽位。
3. 在 **APP SCOPE** 中选择 **Global**，或选中特定应用进行单独覆盖。
4. 点击一条手势行（建议从 **Click** 开始），在右侧下拉菜单选择动作，然后点击 **Save**。
5. 点击左侧的 **Test Gestures**，确认按键识别准确无误。

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 MX Master 3S 按键槽位、APP SCOPE 栏、Side 2 手势列表与展开的 Action 菜单"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## 六组实用的侧键配置方案

先从一两条每天能帮你少抬几十次手的绑定开始：

| 使用场景 | 槽位与手势 | 动作 |
| --- | --- | --- |
| **网页浏览与访达** | `S1 · Click` / `S2 · Click` | **Tabs & Navigation → Back / Forward** |
| **窗口与桌面空间切换** | `S2 · Drag Left / Right`（或 `T · Drag`） | **Gestures & Scrolling → Switch Space Left / Right** |
| **瞬间总览窗口** | `T · Click` 或 `M · Click` | **System Features → Mission Control** |
| **开发者快捷操作** | `S2 · Long Press`（0.5 秒） | **Developer → Copy File Path** 或 **Open Terminal Here** |
| **按住说话语音输入** | `S1 · Modifier Hold` | **Fn**（听写 / Typeless）或 **Right Option** |
| **设计画布缩放** | `M` 或 `S2` + 滚轮 | **Gestures & Scrolling → Trackpad Zoom**（按住按键并滚动） |

不同型号的鼠标会自动各自保存按键配置（两只完全同型号的鼠标共享同一套配置）。你还可以用左侧的 **Import / Export** 备份或分享配置，或通过 **iCloud** 在多台 Mac 间自动同步。

## 排查速查

- 确认 **General → Permissions** 中的 **Accessibility** 与 **Input Monitoring** 均显示 **Granted**（macOS 27.3+ 请参考 [macOS 27.3 权限说明](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
- 如果怀疑其他工具（Logi Options+、BetterMouse、Mac Mouse Fix、SteerMouse）正在争抢同一颗按键，点击 **Test Gestures** 下方的 **Buttons or scrolling not working?**，或参阅[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)。

## 常见问题

### 在 macOS 上任意鼠标都能重映射侧键吗？

可以。平滑滚动、Pointer Speed 与基于点击的标准按键映射无需驱动即可用于任意 USB 或蓝牙鼠标。已识别型号（共 23 款，以罗技 MX Master、MX Anywhere、G502、M720、M750、M850 L、Lift 为主）额外提供交互示意图、扩展命名槽位与 HID++ 硬件控制。

### 映射 MX Master 侧键需要安装 Logi Options+ 吗？

不需要。LinguaX 通过蓝牙与 Bolt/Unifying HID++ 直接与 MX Master 2S/3/3S/4 通信——无需 Logi Options+ 就能管理侧键、拇指键、Scroll Mode、拇指滚轮、硬件 DPI 与 SmartShift。详见 [MX Master 3S 脱离 Logi Options+ 配置指南](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)。

### 在 Mac 上可以给鼠标按键设置长按或滑动手势吗？

可以。大多数按键都支持单击、双击、0.5 秒长按与四向拖动；其中拇指键（`T`）长按需要已识别的罗技 HID++ 型号，`WL/WR` 仅支持单击。

### 系统休眠唤醒或蓝牙重连后，映射还能生效吗？

可以。macOS 唤醒后，蓝牙设备与有线罗技 G 系列鼠标均会自动恢复，无需重启 LinguaX。

## 立即体验

LinguaX 免费下载，提供 **30 天全功能试用**——无需账号，不收集行为遥测。如果合用，只需 **$9.9 一次性买断，覆盖 3 台设备**（无订阅）。

**[下载 LinguaX](/download)**，免费试用 30 天，把鼠标侧键真正用起来。

## 分型号侧键指南

- [MX Master 4](/docs/mouse-plus/models/mx-master-4)——8 个槽位，含 **Actions Ring (`AR`)**
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) 与 [MX Master 3](/docs/mouse-plus/models/mx-master-3)——7 个槽位，含拇指键与拇指滚轮
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) 与 [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3)——轻便差旅布局
- [Logitech G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) 与 [G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight)——Universal HID 侧键方案
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) 与 [MX Ergo](/docs/mouse-plus/models/mx-ergo)——人体工学垂直鼠与轨迹球方案

## 相关文档

- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
- [手势映射](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse 概览](/docs/mouse-plus/overview)
- [使用鼠标按键在 Mac 上按住说话](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [macOS 上的 Mac Mouse Fix 替代方案](/docs/comparisons/mac-mouse-fix-alternative-macos)
- [开发者配置指南](/docs/getting-started/setup-for-developers)
