---
title: 手势映射
description: "在 macOS 为鼠标按键绑定单击、双击、0.5 秒长按、四向拖动（Release / Threshold / Interval）与 Modifier Hold。"
image: /img/linguax-mouse.png
keywords:
  - Mac 鼠标手势映射
  - macOS 鼠标滑动手势
  - Mac 鼠标长按映射
  - 鼠标方向拖动手势
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 手势映射

一颗鼠标按键最多可以承载七个彼此独立的动作，却不会显得杂乱。在 LinguaX 的 **Mouse** 工作区中，每个按键槽位都提供 **Button Press** 按压手势（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`）以及四个 **Directional Drag** 方向拖动手势（`Drag Up`、`Drag Down`、`Drag Left`、`Drag Right`）。

## 单个按键上的手势判定顺序

LinguaX 会优先检查 **Modifier Hold**——只要该按键绑定了它，按下瞬间就会零延迟激活修饰键。否则，引擎会清晰区分短按、静止长按（0.5 秒）与方向拖动：

```mermaid
flowchart TD
    P[按下按键] --> MH{此槽位是否绑定<br/>Modifier Hold？}
    MH -- 是 --> MHF[立即注入修饰键<br/>松开按键瞬间释放]
    MH -- 否 --> MV{按住期间移动距离<br/>超过拖动阈值？}
    MV -- 是 --> DR[Directional Drag<br/>上 / 下 / 左 / 右]
    MV -- 否 --> HD{静止按住 ≥ 0.5 秒？}
    HD -- 是 --> LP[Long Press 动作]
    HD -- 否 --> DC{在双击时间窗口内<br/>按下两次？}
    DC -- 是 --> DCK[Double-Click 动作]
    DC -- 否 --> CK[Click 动作]
```

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 Side 2 的 Button Press 手势（Click、Double-Click、Long Press、Modifier Hold）与 Directional Drag 列表"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 手势类型

- **Click**——单次快速按下并松开。
- **Double-Click**——在 macOS 双击时间窗口内连按两次。
- **Long Press**——按下并保持静止 **0.5 秒**以触发次级动作。在 `Thumb`（`T`）槽位上，长按需要受支持的罗技 HID++ 连接。
- **Directional Drag（`Drag Up` / `Drag Down` / `Drag Left` / `Drag Right`）**——按住按键并向四个方向之一移动鼠标，屏幕上的模式指示器会实时反馈当前拖动状态。
- **Modifier Hold**——在按住按键的整段时间内注入 **Fn (Globe)** 或指定的**左/右** `Command`、`Control`、`Shift`、`Option` 键。保存 Modifier Hold 会替换该按键上的其他手势，保证按下与松开零延迟。

:::note 滚轮倾斜与拇指滚轮槽位（`WL` / `WR`）
`WL` 与 `WR` 槽位仅支持 **Click**。未绑定自定义动作时，按住倾斜滚轮即可向对应方向持续平滑滚动。
:::

## 方向拖动的三种触发模式

方向拖动提供三种触发模式，可根据动作特性匹配最自然的手感：

| 触发模式 | 触发时机 | 适用场景 |
| --- | --- | --- |
| **Release** | 朝某方向拖动并松开按键后触发一次 | 离散单次动作：**Mission Control**、**Show Desktop**、**Switch Space Left / Right**、**Lock Screen** |
| **Threshold** | 拖动距离一越过阈值立即触发（无需先松手） | 追求干脆即时反馈的快速导航（切换标签页或 Space） |
| **Interval** | 越过阈值并继续按住时按固定间隔重复触发 | 步进调节类动作：**Volume Up / Down**、连续 **Next / Previous Tab** 或分步缩放 |

## 示例：在单颗按键上优雅叠加四个手势

把高频导航放在单击，把带有空间方向感的操作放在拖动，既好记又不易误触：

| `S2` 上的手势 | 绑定动作 | 记忆模型 |
| --- | --- | --- |
| `S2 · Click` | **Forward**（或 **Back**） | 日常瞬时轻点 |
| `S2 · Long Press`（0.5 秒） | **Copy File Path** 或 **Mission Control** | 有意停顿按住，不移动手腕 |
| `S2 · Drag Left` | **Switch Space Left**（Release） | 把桌面向左推 |
| `S2 · Drag Right` | **Switch Space Right**（Release） | 把桌面向右推 |

需要零延迟的按住说话或单手 `⌘`-点击时，建议将 **Modifier Hold** 单独留给一颗专用按键（例如 `S1` 或 `T`）。

## 侧键滚动与 Trackpad Zoom

- **Trackpad Zoom：** 将 **Gestures & Scrolling → Trackpad Zoom** 绑定到鼠标按键后，按住该按键并滚动滚轮，即可在浏览器、PDF 与设计画布中平滑缩放。
- **侧键滚动：** 在兼容罗技鼠标（例如 **Logi Lift**）上，按住已配置的侧键并滚动滚轮可触发平滑横向滚动或缩放。

## 使用 Test Gestures 验证

调整多手势按键后，建议随时用 **Mouse** 工作区左栏的 **Test Gestures** 体会一下 0.5 秒长按窗口和拖动方向，确认顺手再投入日常应用。

## 相关文档

- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
- [按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Mac 按住说话语音输入](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
