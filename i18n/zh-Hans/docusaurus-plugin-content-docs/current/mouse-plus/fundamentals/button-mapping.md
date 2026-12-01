---
title: 按键与侧键映射
description: "将鼠标侧键、拇指键、滚轮倾斜与罗技扩展键映射到 macOS 系统功能、快捷键、Apple 快捷指令、SmartShift 或 Modifier Hold。"
image: /img/linguax-mouse-settings.png
keywords:
  - macOS 鼠标按键映射
  - Mac 鼠标侧键映射
  - MX Master 拇指键 Mac
  - 鼠标 Modifier Hold 按住说话
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 按键与侧键映射

macOS 默认几乎不会利用鼠标上的多余按键。在 LinguaX 的 **Mouse** 工作区中，点击鼠标示意图上高亮的任意按键槽位，即可将侧键、中键、拇指键、滚轮倾斜与各型号扩展键绑定到实用的 macOS 操作上。

## 命名按键槽位

不同鼠标硬件与驱动上报的原始按键编号千差万别，因此 LinguaX 使用统一的槽位命名。主**左键**与**右键**有意保持不可配置，避免误操作导致无法点击。

| 槽位 | 对应物理控件 | 可用范围 | 支持的手势 |
| --- | --- | --- | --- |
| `M` | 中键（滚轮按下） | 所有鼠标 | 完整手势集 |
| `S1` – `S4` | 侧键（后退 / 前进 / 额外侧键） | 带侧键的鼠标 | 完整手势集 |
| `T` | 拇指托按键（MX Master）或顶部 DPI/指针速度键（Logi Lift、M850 L） | 已识别的罗技型号 | 完整手势集（拇指键长按需罗技 HID++） |
| `SM` | 滚轮后方的滚动模式切换键 | MX Master 与 MX Anywhere 系列 | 完整手势集 |
| `WL` / `WR` | 水平拇指滚轮（MX Master 3/3S/4）或滚轮左右倾斜（M720、G502 等） | 受支持的罗技型号 | **仅 Click**（未映射时按住倾斜可连续滚动） |
| `AR` | Actions Ring 按键 | MX Master 4 | 完整手势集 |
| `G7` / `G8` / `G9` | 额外 G 键 | G502 X / HERO / Proteus Spectrum | 完整手势集 |
| `Extra 1` – `Extra 5` | 额外厂商按键 | 受支持的多键型号 | 因型号而异 |

你可以在 [Mac 鼠标兼容性数据库](/tools/mouse-compatibility)中查询自己鼠标对应的完整槽位。

## 可选动作分类

在左侧选中按键槽位，点击中间栏的任意手势行，再在右侧选择动作：

- **System Features 与 Apps & Windows**——Mission Control、Launchpad、Show Desktop、控制/通知中心、深色模式、锁定屏幕、台前调度（Stage Manager）、窗口操作与 **Open Application**。
- **Document Editing 与 Finder Actions**——复制/粘贴/撤销命令、访达导航、**Empty Trash**（清倒废纸篓）及常用文件操作。
- **Screenshot & Recording**——原生 macOS 截图动作，包含直接截屏到剪贴板的预设。
- **Tabs & Navigation**——Back、Forward、标签页切换与页面导航。
- **Gestures & Scrolling**——丝滑的 **Switch Space Left / Right**（调用 macOS 原生触控板手势动画）、**Trackpad Zoom**（按住映射按键并滚动滚轮）以及 **Scroll Left / Scroll Right**。
- **Developer**——**Inspect Element**、**Hard Refresh**、**Copy File Path** 与 **Open Terminal Here**。
- **Media Control**——播放/暂停、下一曲/上一曲、音量增减与静音。
- **Automation**——运行 macOS「快捷指令」App 中的任意 **Apple Shortcut**。
- **Toggle Scroll Wheel Mode**——在兼容罗技鼠标上切换有刻度（ratchet）与无极自由滚动（free-spin / SmartShift）。
- **Keyboard Shortcut**——录制任意组合键，支持 `Fn` 组合（如 `Fn + Space`）、独立的 **Delete（`⌫`）/ Forward Delete（`⌦`）**、已被系统占用的组合键，以及**区分左右侧**的 Command、Option、Control、Shift。点击 `×` 可清空录制内容。
- **Modifier Hold** *（独立手势行）*——在按住鼠标按键的整段时间内，精确模拟按住 `Fn (Globe)` 或任意**左/右侧** `Command`、`Control`、`Shift`、`Option` 键。

```mermaid
flowchart TD
    P[选择按键槽位与手势] --> A{动作分类}
    A --> SYS[System / Apps & Windows /<br/>Finder / Screenshot / Developer]
    A --> NAV[Tabs & Navigation /<br/>Gestures & Scrolling / SmartShift]
    A --> MED[Media Control 与<br/>Apple Shortcuts]
    A --> KS[Keyboard Shortcut<br/>含 Fn、Delete、左右修饰键]
    A --> MH[Modifier Hold 行<br/>Fn 或左/右 ⌘ ⌥ ⌃ ⇧]
    MH -. 按住即生效、松开即释放 .-> PTT[按住说话与单手修饰键工作流]
```

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 MX Master 3S 按键槽位、Side 2 手势列表，以及展开的 Action 菜单（含 System Features、Apps & Windows、Gestures & Scrolling、Developer、Media Control、Automation、Toggle Scroll Wheel Mode 与 Keyboard Shortcut）"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

:::note AppleScript 与切换输入法在哪里配置？
- **Custom Script (AppleScript)** 在 **Keyboard** 工作区中配置——详见 [AppleScript 与 Apple 快捷指令](/docs/keyboard/applescript-and-shortcuts)。
- **输入法直达切换**在 **Input Sources → Shortcuts** 中配置——详见[应用与网站规则](/docs/input-source/app-and-website-rules)。
:::

## Modifier Hold（按住说话与单手修饰键工作流）

在按键上选择 **Modifier Hold** 后，按下鼠标键的瞬间就会注入对应修饰键，松开的瞬间立即释放：

- **语音输入 / 按住说话：** 选择 **Fn** 配合 macOS 听写或 Typeless 使用，或按语音工具要求选择特定修饰键（例如 **Right Option**）。详见[使用鼠标按键在 Mac 上按住说话](/docs/push-to-talk/push-to-talk-voice-typing-mac)。
- **单手快捷键：** 将 **Left Command** 或 **Left Shift** 绑定到侧键，实现单手 `⌘`-点击链接或 `⇧`-连选项目。
- **单键独占：** 保存 Modifier Hold 会替换同一按键上的其他手势，确保按下与松开零延迟。

## 使用 Test Gestures 验证

编辑完映射后，点击 **Mouse** 工作区左侧栏的 **Test Gestures**，确认每次按键都按预期触发。如果按键无响应，点击其下方的 **Buttons or scrolling not working?**，或查阅[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)。

## 相关文档

- [手势映射](/docs/mouse-plus/fundamentals/gesture-mapping)
- [如何映射 macOS 鼠标侧键](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [快捷键与热键](/docs/concepts/shortcut-and-hotkeys)
