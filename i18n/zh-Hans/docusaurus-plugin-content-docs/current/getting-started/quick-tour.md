---
title: 五分钟快速导览
description: "五分钟快速浏览 LinguaX 左侧五大工作区：Mouse、Keyboard、Input Sources、AIx 与 General。"
image: /img/linguax-settings.png
keywords:
  - LinguaX 快速导览
  - LinguaX 操作入门
  - Mac 鼠标应用指南
  - LinguaX 界面介绍
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 五分钟快速导览

这份导览带你依次走过 LinguaX 左侧边栏的五个工作区，让你一眼看清每项控制所在的位置，并在大约五分钟内验证完基础配置。

## 1. Mouse——设备、手势与 Pointer & Scroll

打开 **Mouse**（边栏第一个图标）。三栏布局将当前鼠标的所有设置并排呈现：

- **左栏：** 已连接设备状态（型号、连接方式，以及 BLE / 罗技 HID++ 鼠标的电量）、交互式按键示意图、**Test Gestures**、**Import / Export** 与 **Clear All Configurations**。
- **中栏：** **APP SCOPE**（`Global` 全局或按应用覆盖），以及当前选中按键槽位的完整手势列表（`Click`、`Double-Click`、`Long Press`、`Modifier Hold` 与四向 `Directional Drag`）。
- **右栏（`Pointer & Scroll`）：** 按设备保存的 **Pointer Speed**（兼容罗技鼠标额外提供独立的硬件 **DPI** 滑块）、全局 **Smooth Scroll**（`Enabled`、`Min Step`、`Speed Gain`、`Duration`），以及 **Reverse Vertical / Reverse Horizontal** 开关。

**1 分钟检查：** 开启 Smooth Scroll，将一个侧键（`S1` 或 `S2`）绑定为 **Mission Control**，并在 **Test Gestures** 中确认触发正常。

## 2. Keyboard——全局快捷键与自动化

打开 **Keyboard**，在三个清晰的分类——**Media & System**、**Apps & Content** 与 **Automation**——中管理键盘触发动作，或在 **All Shortcuts** 中总览全部快捷键。右侧 **Shortcut Overview** 栏会显示全局快捷键的就绪状态。

<ThemedImage
  alt={"LinguaX Keyboard 工作区，展示按 Media & System、Apps & Content 与 Automation 分组的 All Shortcuts"}
  sources={{
    light: useBaseUrl('/img/linguax-keyboard.png'),
    dark: useBaseUrl('/img/linguax-keyboard-dark.png'),
  }}
  width="640"
/>

**1 分钟检查：** 点击 **+ Add**，为 **Toggle Dark Mode** 或内置的 **Clear Pasteboard** AppleScript 模板绑定一条快捷键并触发一次。

## 3. Input Sources——应用规则、网站规则与直达快捷键

打开 **Input Sources**，让键盘输入语言始终与当前焦点内容保持同步：

- **Overview：** 当前启用的输入法与自动切换状态。
- **Shortcuts：** 为指定输入法绑定直达快捷键（无需循环切换）。
- **App Rules：** 按应用指定默认输入法（无需 Accessibility 权限即可工作）。
- **Web Rules：** 按浏览器域名覆盖输入法（优先精确匹配主机名，随后回退至父域名，例如 `mail.google.com` → `google.com`，自动去除 `www.`）。支持 Safari、Chrome、Edge、Brave、Opera 与 Arc——不支持 Firefox。
- **Source Settings（右栏）：** **Automatic Switching** 总开关与 **Default Source** 兜底输入法。

**1 分钟检查：** 添加一条 App Rule（例如代码编辑器 → `ABC`）和一条 Web Rule，然后在窗口和浏览器标签页之间切换验证。

## 4. AIx——对选中文本执行动作

打开 **AIx**，在支持的应用中对选中文字运行聚焦的写作动作（**Polish**、**Proofread**、**Simplify**、**Expand**、**Translate**、**Summarize** 及自定义提示词）：

- **Overview：** 查看服务状态、开关选区菜单，并在 **Quick Test** 中用样本文本试跑（最多 20,000 字符；测试文本永不保存）。
- **Actions：** 将常用动作固定到快捷菜单顶部并拖拽排序。
- **Service：** 选择 **LinguaX AI**（点数计费）或 **Your API**（OpenAI 兼容接口，API Key 存于 macOS Keychain），审阅文本传输同意说明，并排除不希望弹出菜单的应用。
- **Activity：** 查看最近 7 天的本地元数据（不保存文本正文）。

**1 分钟检查：** 打开 **AIx → Service** 审阅或配置服务，再到 **AIx → Overview → Quick Test** 测试一句话。

## 5. General——应用行为、权限、许可与支持

打开 **General**（齿轮图标）管理全局选项：

- **General：** **Enable LinguaX**（与右上角 **Pause** 胶囊同步）、**Launch at Login**、**Show Menu Bar Icon**、**Automatic Updates**、**Show Action Feedback** 与 **App Language**。
- **Permissions：** 实时查看 **Accessibility** 与 **Input Monitoring** 状态，支持一键 **Open Settings**。
- **About & License：** 当前版本号、试用或 Lifetime 许可状态及激活详情。
- **Support：** 打开 **Diagnostics Center**，在遇到异常时采集并导出诊断日志。

<ThemedImage
  alt={"LinguaX General 设置界面，展示 Enable LinguaX、Launch at Login、Show Menu Bar Icon、Automatic Updates 与 Show Action Feedback"}
  sources={{
    light: useBaseUrl('/img/linguax-settings.png'),
    dark: useBaseUrl('/img/linguax-settings-dark.png'),
  }}
  width="640"
/>

## 接下来阅读

- [开发者配置指南](/docs/getting-started/setup-for-developers)或[设计师配置指南](/docs/getting-started/setup-for-designers)——可直接照抄的配置模板
- [Mouse 概览](/docs/mouse-plus/overview)——深入了解平滑滚动、手势与硬件 DPI
- [快捷键与热键](/docs/concepts/shortcut-and-hotkeys)——动作分类、罗技消费级按键与 AppleScript
- [AIx 文本动作](/docs/aix/overview)——Translate、Polish 与 Your API 完整设置
