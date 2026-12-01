---
title: LinguaX 使用指南
description: "LinguaX 文档——约 10 MB 原生 macOS 工具，集成鼠标增强、键盘自动化、输入法自动切换与 AIx 文本动作。"
image: /img/linguax-mouse.png
keywords:
  - LinguaX 文档
  - LinguaX 使用指南
  - Mac 鼠标工具
  - Mac 输入法自动切换
  - LinguaX AIx
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

LinguaX 是一款约 10 MB 的原生 macOS 工具，围绕四项彼此独立的能力构建——**Mouse** 鼠标增强、**Keyboard** 快捷键与自动化、**Input Sources** 输入法自动切换，以及 **AIx** 文本动作——全部整合在一个简洁、无需驱动的原生应用中。

每个模块均可独立使用。你可以只用它驯服第三方鼠标，只用它让键盘布局在不同应用和网站间保持一致，也可以在一个轻量原生进程中同时组合这四项能力。

## 工作区一览

左侧边栏直达五个平级板块（右上角还提供全局 **Pause** 暂停开关）：

| 边栏板块 | 涵盖内容 | 开始阅读 |
| --- | --- | --- |
| **Mouse** | 平滑滚动、按键与手势映射、按应用覆盖、Pointer Speed，以及罗技硬件 DPI / SmartShift | [Mouse 概览](/docs/mouse-plus/overview) |
| **Keyboard** | 全局快捷键、9 个罗技消费级按键、预设文本粘贴、AppleScript 模板与 Apple 快捷指令 | [快捷键与热键](/docs/concepts/shortcut-and-hotkeys) |
| **Input Sources** | 按应用和浏览器域名自动切换输入法，以及直达切换快捷键 | [输入法自动切换](/docs/input-source/auto-switch) |
| **AIx** | 使用 LinguaX AI 或 Your API 对选中文本执行翻译、润色、校对、精简、扩写与摘要 | [AIx 文本动作](/docs/aix/overview) |
| **General** | 开机自启、菜单栏显示、操作反馈 HUD、Permissions、许可与 Diagnostics Center | [首次运行](/docs/getting-started/first-run) |

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 MX Master 3S 按键槽位、手势映射与 Pointer & Scroll 控件"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 从这里开始

初次使用 LinguaX？三篇简短指南带你从下载一路走到验证完成的日常配置：

1. [安装指南](/docs/getting-started/installation)——通过 Homebrew Cask 或拖入 Applications，一分钟内完成安装。
2. [首次运行](/docs/getting-started/first-run)——授予 macOS 权限（含 macOS 27.3 说明）并验证第一条规则。
3. [快速导览](/docs/getting-started/quick-tour)——五分钟走完左侧全部五个板块。

想直接参考按职业整理好的配置方案？请参阅[开发者配置指南](/docs/getting-started/setup-for-developers)或[设计师配置指南](/docs/getting-started/setup-for-designers)。

## 按目标查阅核心指南

### 配置鼠标

- [Mouse 概览](/docs/mouse-plus/overview)——核心能力、原生架构，以及通用鼠标与罗技 HID++ 支持范围。
- [平滑滚动](/docs/mouse-plus/fundamentals/smooth-scrolling)——Min Step、Speed Gain、Duration、修饰键临时绕过，以及独立的垂直/水平反转。
- [按键映射](/docs/mouse-plus/fundamentals/button-mapping)与[手势映射](/docs/mouse-plus/fundamentals/gesture-mapping)——单击、双击、0.5 秒长按、四向拖动（Release / Threshold / Interval）与 Modifier Hold。
- [指针速度与硬件 DPI](/docs/mouse-plus/fundamentals/pointer-speed)——按设备保存的 Pointer Speed，以及罗技 HID++ 硬件 DPI 与 SmartShift。
- [兼容型号](/docs/mouse-plus/device-compatibility)——USB/蓝牙通用基准能力、23 款增强识别型号及各型号设置指南。

### 自动化键盘与输入法

- [快捷键与热键](/docs/concepts/shortcut-and-hotkeys)——Media & System、Apps & Content、Automation，以及单键与罗技消费级按键触发。
- [AppleScript 与 Apple 快捷指令](/docs/keyboard/applescript-and-shortcuts)——本地 AppleScript（含 3 个内置模板）与 Apple 快捷指令集成。
- [输入法自动切换](/docs/input-source/auto-switch)与[应用与网站规则](/docs/input-source/app-and-website-rules)——优先级始终为 **Web Rule > App Rule > Default Source**（支持 Safari、Chrome、Edge、Brave、Opera 与 Arc；Firefox 不支持域名规则）。

<ThemedImage
  alt={"LinguaX Input Sources 工作区，展示 App Rules 与全局 Automatic Switching 设置"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

### 语音输入与 AIx 文本动作

- [Mac 按住说话语音输入](/docs/push-to-talk/push-to-talk-voice-typing-mac)——按住鼠标侧键模拟 **Fn (Globe)** 或左/右修饰键，配合 macOS 听写、Typeless、Wispr Flow 或 superwhisper 使用。
- [AIx 文本动作](/docs/aix/overview)——六种内置写作动作、自定义提示词、Quick Test，以及自带接口（Your API，密钥存于 macOS Keychain）。

## 为什么选择 LinguaX

- **原生且轻量**——约 10 MB 原生 macOS 应用（同时支持 Apple Silicon 与 Intel），无 Electron 运行时、无内核扩展、无臃肿厂商驱动。
- **清晰的隐私边界**——核心鼠标、键盘与输入法处理完全在 Mac 本机运行，无需账号，无行为遥测。下载、更新与许可验证会使用网络；iCloud 配置同步为可选项；AIx 仅在你明确触发动作并同意传输时发送文本。详见[隐私与安全](/docs/reference/privacy-and-security)。
- **免驱广泛兼容**——任意 USB 或蓝牙鼠标开箱即享基础鼠标功能，同时为 23 款型号提供增强识别与 HID++ 硬件控制。
- **坦诚的定价**——**30 天全功能试用**，随后只需 **[$9.9 一次性 Lifetime 买断许可](/docs/reference/trial-vs-lifetime)**，覆盖 **3 台设备**（无订阅）。托管 **LinguaX AI** 使用点数计费，也可接入 **Your API** 零点数消耗。

:::note 作者的一句心里话
我做 LinguaX 的初衷其实挺朴素：之前为了在 Mac 上把第三方鼠标和输入法用顺手，菜单栏里得同时挂四五个小工具，不仅互相抢权限，Mac 一休眠醒来还动不动罢工。如果你好奇它背后的取舍与故事，欢迎看看[为什么我要做 LinguaX](/docs/reference/why-linguax)。
:::

## 从其他工具迁移？

- [Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)——替换 Electron 套件，同时保留硬件 DPI 与 SmartShift。
- [Mos、LinearMouse 与 Mac Mouse Fix 对比](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)——对比单一功能免费工具与一体化原生应用。
- [MX Master 3S：从 Logi Options+ 迁移](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)——逐步迁移指南。

需要帮助？请参阅[常见问答](/docs/reference/faq-general)、[问题排查](/docs/troubleshooting/common-issues)，或发送邮件至 [hello@linguax.app](mailto:hello@linguax.app)。
