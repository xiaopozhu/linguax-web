---
title: 快捷键与热键
sidebar_label: 快捷键与动作
description: "在 LinguaX Keyboard 页面配置全局快捷键、9 个罗技消费键、预设文本粘贴、AppleScript 与快捷指令，附全入口动作对照表。"
image: /img/linguax-keyboard.png
keywords:
  - linguax 快捷键
  - mac 全局热键动作
  - 罗技多媒体键 mac
  - applescript 快捷键
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 快捷键与热键

在 **Keyboard** 工作区中，你可以将全局快捷键绑定到系统控制、应用启动、预设文本粘贴、**Apple Shortcuts** 以及本地 **AppleScript**。界面按 **All Shortcuts**、**Media & System**、**Apps & Content** 与 **Automation** 清晰分组，右侧 **Shortcut Overview** 实时显示全局快捷键就绪状态。

<ThemedImage
  alt={"LinguaX Keyboard 页面：按 Media & System、Apps & Content 与 Automation 分组管理全局快捷键，右侧显示 Global Shortcuts Ready 状态"}
  sources={{
    light: useBaseUrl('/img/linguax-keyboard.png'),
    dark: useBaseUrl('/img/linguax-keyboard-dark.png'),
  }}
  width="640"
/>

## 三种触发方式

1. **标准全局键盘快捷键**：支持任意修饰键组合（`⌘`、`⌥`、`⌃`、`⇧`、`Fn`，并区分左右修饰键），以及白名单单键触发（**F1–F19**、导航键，以及独立的 **Delete `⌫` / Forward Delete `⌦`**）。录制弹窗中可点击 `×` 清除已录制快捷键。
2. **罗技 HID 消费键（9 个固定按键）**：LinguaX 通过 HID Consumer Page 监听以下 9 个罗技消费键：**Calculator、Back、Forward、Play/Pause、Next、Previous、Volume Up、Volume Down、Mute**。（不承诺支持这 9 个之外的任意非标多媒体键。）
3. **鼠标按键与手势**：在 **Mouse** 工作区中配置，详见 [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)。

## 各工作区可用动作对照表

不同触发入口暴露各自最匹配的动作集合：

| 动作类型 | Keyboard 工作区 | Mouse 工作区 | Input Sources → Shortcuts |
| --- | :---: | :---: | :---: |
| **系统设置预设**（调度中心、深色模式、截图、窗口与访达、开发者工具等） | 支持 *（见下方鼠标专属说明）* | 支持 | — |
| **媒体控制**（播放/暂停、切歌、音量、静音） | 支持 | 支持 | — |
| **打开应用（Open Application）** | 支持 | 支持 | — |
| **运行 Apple Shortcuts（快捷指令）** | 支持 | 支持 | — |
| **粘贴预设文本（Paste Preset Text）** | **支持** | — | — |
| **自定义脚本（AppleScript）** | **支持** | — | — |
| **发送键盘快捷键（Keyboard Shortcut）** | — | **支持** | — |
| **修饰键按住（Modifier Hold：`Fn` 或左/右 `⌘ ⌥ ⌃ ⇧`）** | — | **支持** | — |
| **切换滚轮模式（Toggle Scroll Wheel Mode / SmartShift）** | — | **支持**（兼容罗技型号） | — |
| **直达切换输入法（Switch Input Source）** | — | — | **支持** |

:::note 仅限鼠标触发的系统预设
有 3 项系统预设仅支持鼠标触发，不开放给键盘快捷键：**切换桌面空间（Switch Space Left / Right）**（走 macOS 原生触控板手势过渡）、**清倒废纸篓（Empty Trash）**与**在此打开终端（Open Terminal Here）**。
:::

## 添加快捷键步骤

1. 在 **General → Permissions** 确认 **Input Monitoring** 与 **Accessibility** 均为 **Granted**。
2. 进入左侧 **Keyboard**，点击 **+ Add**。
3. 点击快捷键录制区，按下目标组合键（或 9 个罗技消费键之一）。
4. 选择对应分类下的动作并保存。
5. 确认右侧 **Shortcut Overview** 显示 **Global Shortcuts · Ready**，切到其他应用试按一次即可。

## 自定义脚本与快捷指令

- **Custom Script** 仅支持本地 **AppleScript**，内置 **3 个模板**（Restart Dock、Copy Current Path、Clear Pasteboard）；Shell 命令可通过 `do shell script` 间接调用。
- **Apple Shortcuts** 支持在键盘和鼠标两侧直接触发系统「快捷指令」。

详细用法与权限处理见 [AppleScript 与苹果快捷指令](/docs/keyboard/applescript-and-shortcuts)。

## 避免快捷键冲突

- 尽量避开 macOS 核心快捷键（`⌘ Space`、`⌘ Tab`、`⌘ Q`、`⌘ W`）及 IDE 高频热键。
- 录制已占用的组合键时，LinguaX 录制器会准确捕获按键而不会误触发菜单命令。
- 调试期间建议在 **General → General** 开启 **Show Action Feedback**，屏幕底部会短暂弹出动作确认提示。

## 相关文档

- [AppleScript 与苹果快捷指令](/docs/keyboard/applescript-and-shortcuts)
- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
- [开发者配置方案](/docs/getting-started/setup-for-developers)
- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
