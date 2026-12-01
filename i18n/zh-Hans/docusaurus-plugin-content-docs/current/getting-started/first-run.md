---
title: 首次运行与基础设置
description: "LinguaX 首次运行指南：授予 Accessibility 与 Input Monitoring 权限、开启平滑滚动、验证按键映射并添加第一条规则。"
image: /img/linguax-permissions.png
keywords:
  - LinguaX 首次运行
  - LinguaX 设置指南
  - Mac 鼠标应用权限
  - LinguaX macOS 27.3 权限
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 首次运行与基础设置

这份五分钟指南帮你在 macOS 上把 LinguaX 顺利跑起来，不必一开始就折腾所有选项。先搞定权限，再在你关心的模块里拿到第一个立竿见影的效果——Mouse、Input Sources、Keyboard 与 AIx 彼此独立，按需启用即可。

## 首次运行流程一览

```mermaid
flowchart TD
    A[从 /Applications 启动 LinguaX] --> B[菜单栏出现图标]
    B --> C[General → Permissions<br/>授予 Accessibility + Input Monitoring]
    C --> D{你想先配置哪一项？}
    D --> M[Mouse：平滑滚动 +<br/>一条侧键映射]
    D --> I[Input Sources：一条 App Rule +<br/>一条 Web Rule]
    D --> K[Keyboard / AIx：<br/>一条快捷键或 Quick Test]
    M --> V[用 Test Gestures 验证]
    I --> V
    K --> V
```

## 第 1 步：从 Applications 启动

1. 从 `/Applications` 打开 **LinguaX**。
2. 确认 macOS 菜单栏中出现 LinguaX 图标，点击即可打开主窗口。

<ThemedImage
  alt={"macOS 菜单栏示意图：展示 LinguaX 鼠标图标位于系统状态图标旁"}
  sources={{
    light: useBaseUrl('/img/linguax-menubar-icon.svg'),
    dark: useBaseUrl('/img/linguax-menubar-icon-dark.svg'),
  }}
  width="720"
/>

## 第 2 步：授予 macOS 权限

1. 在 LinguaX 左侧边栏打开 **General → Permissions**。
2. 分别点击 **Accessibility** 和 **Input Monitoring** 对应的 **Open Settings**，在弹出的 macOS 系统设置页面中开启 **LinguaX**。
3. 返回 LinguaX——两张权限卡片会自动更新为 **Granted**（如果刚开启后仍显示 Required，请退出并重新打开 LinguaX）。

- **Accessibility** 用于鼠标事件拦截、平滑滚动、Pointer Speed、快捷键模拟、读取浏览器 URL（用于网站规则）以及 AIx 选区文本读取。
- **Input Monitoring** 用于 HID 设备识别以及按键与快捷键捕获。
- 按应用切换输入法无需 Accessibility；按网站域名切换则需要。

:::note macOS 27.3 及更高版本
在 macOS 27.3 上，LinguaX 的辅助功能权限需在「**系统设置 → 隐私与安全性 → 系统与应用保护覆盖**」（System & App Protection Override）中授予（新的「辅助功能」列表仅限辅助技术类 App）。点击 **+** 选择 `/Applications/LinguaX.app`，然后选择「**覆盖系统保护**」（Override System Protections）——**不要**选「选择 App」（Choose Apps）。完整步骤请参阅 [macOS 权限设置](/docs/troubleshooting/permissions-on-macos#macos-27-3)。
:::

<ThemedImage
  alt={"LinguaX General → Permissions 页面，展示 Accessibility 与 Input Monitoring 均已显示 Granted"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## 第 3 步：体验第一个 Mouse 提升

点击左侧边栏的 **Mouse**。三栏布局将设备示意图放在左侧、按键手势放在中间、**Pointer & Scroll** 放在右侧：

1. 在 **Pointer & Scroll → SMOOTH SCROLL** 中开启 **Enabled**，找一个长网页或文档滚动体验。（按住 `⌘`、`⌥`、`⌃`、`⇧` 或 `Fn` 可临时暂停平滑滚动，方便精准缩放。）
2. 点击鼠标示意图上的某个按键标记（例如 `S2`），选择 **Click**，绑定一个高频操作（例如 **Mission Control** 或 **Back**）。
3. 点击左侧 **CONFIGURATION** 下的 **Test Gestures**，确认按键触发顺畅准确。

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 MX Master 3S 按键槽位、Side 2 手势列表与 Pointer & Scroll 控件"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 第 4 步：试试 Input Sources（可选）

如果你日常使用多种语言输入，打开左侧边栏的 **Input Sources**：

1. 在右侧 **Source Settings** 栏中开启 **Automatic Switching**，并选择 **Default Source**（例如 `ABC`）。
2. 进入 **App Rules**，点击 **+ Add**，为常用编辑器或聊天软件绑定对应的输入法。
3. 进入 **Web Rules**，点击 **+ Add**，为一个高频域名添加规则（例如 `google.com` → `ABC`）。域名规则支持 Safari、Chrome、Edge、Brave、Opera 与 Arc（不支持 Firefox）。
4. 在这些应用和标签页之间切换，确认键盘布局会自动跟随。

<ThemedImage
  alt={"LinguaX Input Sources 工作区，展示 App Rules 及已开启 Automatic Switching 的 Source Settings"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

## 第 5 步：探索 Keyboard 与 AIx（可选）

- **Keyboard：** 打开左侧边栏 **Keyboard**，点击 **+ Add** 即可为系统设置、启动应用、预设文本、Apple 快捷指令或 AppleScript 模板绑定全局快捷键（首次运行脚本时请批准 macOS 的 **Automation** 授权提示）。
- **AIx：** 打开 **AIx → Service** 选择 **LinguaX AI** 或 **Your API**，阅读并同意文本传输说明，然后到 **AIx → Overview → Quick Test** 用一小段文字测试效果。
- **启动行为：** 打开 **General → General** 开启 **Launch at Login**，并按喜好决定是否保留 **Show Action Feedback** 与 **Show Menu Bar Icon**。

## 接下来阅读

- [快速导览](/docs/getting-started/quick-tour)——五分钟走完左侧全部五个板块
- [Mouse 概览](/docs/mouse-plus/overview)——深入了解平滑滚动、手势、硬件 DPI 与按应用覆盖
- [应用与网站规则](/docs/input-source/app-and-website-rules)——域名匹配规则与优先级详解
- [AIx 文本动作](/docs/aix/overview)——内置动作、自定义提示词与隐私控制
- [常见问题排查](/docs/troubleshooting/common-issues)——功能未触发时的快速定位方法
