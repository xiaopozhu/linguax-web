---
title: 按应用覆盖设置
description: "在 LinguaX 中按应用覆盖 Smooth Scroll 开关与鼠标按键手势，并附 Global、按设备与按应用作用域完整对照表。"
image: /img/linguax-mouse-settings.png
keywords:
  - Mac 按应用鼠标设置
  - macOS 分应用鼠标映射
  - Mac 按应用平滑滚动
  - 鼠标分应用规则
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 按应用覆盖设置

一套鼠标设置很难通吃所有软件。在 Safari 里丝滑顺手的平滑滚动，到了 Xcode 或 3D 视口里可能会显得不够干脆；在浏览器里用来前进/后退的侧键，切进 Figma 后往往更适合改成「适应窗口」与「切换界面」。

**按应用覆盖设置（App-Scoped Overrides）**让你保留一套干净的 **Global** 全局基线，只针对真正需要差异化行为的少数应用单独覆写。

## 作用域对照表：Global、按设备与按应用

摸清每项设置归属的层级，配置时就不用靠猜：

| 设置项 | Global（全局） | 按设备（Per-Device） | 按应用（`APP SCOPE`） |
| --- | :---: | :---: | :---: |
| **Smooth Scroll 开关** | 默认值 | — | **支持（可按应用覆盖）** |
| **按键与手势映射**（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、四向 `Drag`） | 默认值 | — | **支持（可按应用覆盖）** |
| **Smooth Scroll 滑块**（`Min Step`、`Speed Gain`、`Duration`） | **仅全局** | — | — |
| **Reverse Vertical / Reverse Horizontal** | **仅全局** | — | — |
| **Pointer Speed** | — | **按设备保存** | — |
| **罗技硬件 DPI** | — | **按设备保存** | — |

```mermaid
flowchart TD
    E[触发鼠标事件] --> F[识别前台应用 Bundle ID]
    F --> M{该应用是否存在<br/>按应用覆盖？}
    M -- 是 --> AS[应用该软件专属的 Smooth Scroll 开关<br/>和/或按键手势映射]
    M -- 否 --> G[应用 Global 全局基线]
    AS --> D[发送到应用]
    G --> D
```

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示按键手势列表上方包含 Global 与各应用图标的 APP SCOPE 栏"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## 如何添加按应用覆盖

1. 在左侧边栏打开 **Mouse**，并在鼠标示意图上选中要调整的按键槽位。
2. 在中间栏的 **APP SCOPE** 下，点击要单独定制的应用图标（运行中的应用会随启动或退出自动更新）。
3. 按需配置以下一项或两项：
   - **Smooth Scroll 开关：** 在右侧切换 **SMOOTH SCROLL → Enabled**，仅对该应用开启或关闭平滑滚动。
   - **手势映射：** 为该应用单独编辑任意手势行（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、`Drag Up/Down/Left/Right`）。
4. 其余应用保持不动，它们会继续沿用你的 **Global** 配置。

## 实用的覆盖示例

| 目标应用 | 建议覆盖项 | 原因 |
| --- | --- | --- |
| **Xcode / VS Code / Terminal** | Smooth Scroll **关闭**；`S2 · Long Press` → **Open Terminal Here** | 代码与终端保持利落逐行滚动，浏览器继续丝滑 |
| **Figma / Illustrator** | `S1 · Click` → `⇧1`（适应窗口）；`S2 · Click` → `⌘\`（切换界面） | 将浏览器前进/后退替换为画布原生高频操作 |
| **远程桌面 / 游戏**（Parsec、Moonlight、Steam） | Smooth Scroll **关闭**；清空自定义侧键覆盖 | 将原始滚轮刻度与原生侧键直接透传给远程端或游戏 |

建议让覆盖保持克制和明确——在一套稳健的 Global 基线上叠加两三条精准覆盖，远比几十条互相牵制的规则更好记、更好维护。

## 相关文档

- [规则与优先级](/docs/concepts/rules-and-priority)
- [平滑滚动](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [手势映射](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse 概览](/docs/mouse-plus/overview)
