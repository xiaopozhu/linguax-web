---
title: 平滑滚动
description: "在 macOS 上用可调平滑曲线（Min Step、Speed Gain、Duration）、修饰键临时绕过与独立方向反转，告别第三方鼠标滚动卡顿。"
image: /img/linguax-smooth-scroll.jpg
keywords:
  - Mac 平滑滚动
  - 修复 macOS 鼠标滚动卡顿
  - Mac 鼠标滚动平滑
  - Mac 单独反转鼠标滚动方向
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 平滑滚动

大多数第三方鼠标在 macOS 上发送的是生硬的离散刻度——滚轮每拨一格，页面就猛跳好几行，远不如触控板顺滑。LinguaX 在 **Mouse → Pointer & Scroll → SMOOTH SCROLL** 中拦截离散鼠标滚轮事件，并将其插值为一条柔和的阻尼曲线。

## 处理管线工作原理

平滑滚动**仅作用于鼠标滚轮**。Mac 内置及外接 Apple 触控板的连续滚动事件会原样直通；同时，按住任意修饰键（`⌘`、`⌥`、`⌃`、`⇧` 或 `Fn`）会临时绕过平滑处理，让 `⌘ + 滚轮` 缩放与修饰键滚轮快捷键始终精准无漂移。

```mermaid
flowchart TD
    W[鼠标滚轮刻度] --> C{是否按住修饰键？<br/>⌘ ⌥ ⌃ ⇧ Fn}
    C -- 是 --> BP[原始事件直通<br/>缩放与修饰键滚动保持利落]
    C -- 否 --> S{当前应用是否开启<br/>Smooth Scroll？}
    S -- 否 --> BP
    S -- 是 --> I[按阻尼曲线插值<br/>Min Step · Speed Gain · Duration]
    I --> APP[应用收到顺滑滚动]
    BP --> APP
```

<ThemedImage
  alt={"LinguaX Pointer & Scroll 面板，展示 Smooth Scroll 的 Enabled 开关、Min Step、Speed Gain、Duration 滑块以及 Reverse Vertical / Reverse Horizontal 开关"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## 三项全局手感参数

三个全局滑块共同决定所有启用平滑滚动的应用的滚动曲线：

| 参数 | 范围 | 默认值 | 作用说明 |
| --- | :---: | :---: | --- |
| **Min Step** | `1.0` – `100.0` | `33.6` | 单格滚轮的最小滚动距离。调低适合精细逐行浏览；若觉得轻拨一格移动太少，可适当调高。 |
| **Speed Gain** | `1.0` – `10.0` | `2.70` | 整体滚动行程倍率。调高可更快速地翻阅长文档；调低则更利于停顿细读。 |
| **Duration** | `1.0` – `5.0` | `4.35` | 惯性滑行尾段时长。调高更接近触控板轻拂的滑行感；调低则停得更干脆、惯性更短。 |

随时可点击 **Pointer & Scroll** 底部 **ACTIONS** 中的 **Reset Defaults** 恢复默认值。

### 实用起步预设

建议每次只微调一个滑块，并在主力浏览器和编辑器中试用几分钟再继续调整：

| 手感风格 | Min Step | Speed Gain | Duration | 适用场景 |
| --- | :---: | :---: | :---: | --- |
| **均衡（默认）** | `33.6` | `2.70` | `4.35` | 日常网页浏览、阅读文档与综合办公 |
| **利落可控（编程）** | `24.0` – `30.0` | `2.0` – `2.4` | `2.5` – `3.2` | 代码编辑器、终端与高密度表格，减少滑行过冲 |
| **触控板滑行感（阅读）** | `35.0` – `45.0` | `2.8` – `3.6` | `4.2` – `4.8` | 长文章、PDF、Slack 对话串与有刻度办公滚轮 |

## 单独反转鼠标滚动方向（不影响触控板）

在 **Pointer & Scroll → GLOBAL SCROLL** 中提供两个独立的全局开关，只反转鼠标滚动方向，不会触碰触控板的 macOS 自然滚动设置：

- **Reverse Vertical**——全局反转鼠标滚轮的上下滚动方向。
- **Reverse Horizontal**——独立反转水平滚动方向（滚轮左右倾斜与拇指滚轮）。

与 macOS 系统默认行为的完整对比请参阅[仅反转鼠标滚动方向](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)。

## 横向滚动、滚轮倾斜与侧键滚动

- **拇指滚轮与滚轮倾斜（`WL`/`WR`）：** 兼容罗技鼠标在拇指滚轮和倾斜滚轮上均支持平滑横向滚动。当某一倾斜方向未绑定自定义动作时，按住倾斜滚轮即可持续平滑滚动。
- **组合横向动作：** 你也可以将 **Gestures & Scrolling → Scroll Left** / **Scroll Right** 映射到任意按键或手势。
- **侧键滚动与 Trackpad Zoom：** 在兼容罗技鼠标（如 Lift）上，按住已配置的侧键并滚动滚轮可实现平滑滚动或缩放；任意鼠标均支持绑定 **Gestures & Scrolling → Trackpad Zoom**（按住映射按键并滚动滚轮即可缩放）。

## 按应用覆盖

只有 **Smooth Scroll 开关**支持按应用覆盖（在 **Mouse** 工作区的 **APP SCOPE** 中设置）。**Min Step**、**Speed Gain**、**Duration** 以及 **Reverse Vertical / Reverse Horizontal** 严格为全局设置。详见[按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)。

## 相关文档

- [修复 macOS 鼠标滚动卡顿](/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos)
- [仅反转鼠标滚动方向](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
- [按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [鼠标滚动测试工具](/tools/mouse-scroll-test)
