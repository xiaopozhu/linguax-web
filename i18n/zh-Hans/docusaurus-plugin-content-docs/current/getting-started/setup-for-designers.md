---
title: 设计师配置指南
description: "面向设计师的 LinguaX macOS 配置蓝图：画布平滑滚动、指针速度与硬件 DPI、缩放平移鼠标快捷操作，以及输入法自动切换。"
keywords:
  - Mac 设计师鼠标设置
  - Mac 设计工具指针设置
  - Mac Figma 鼠标映射
  - macOS 鼠标缩放平移快捷键
---

# 设计师配置指南

设计工具对鼠标提出两项看似矛盾的要求：在长参考页、画板与需求文档间浏览要顺滑，而在微调像素、缩放画布和按单键工具快捷键时又要绝对精准。这份配置蓝图适用于 Figma、Sketch、Illustrator、Photoshop 与 Blender 等设计工作流。

## 推荐配置蓝图一览

```mermaid
flowchart TD
    S([设计师工作流]) --> M[1. Mouse：Pointer Speed + 硬件 DPI<br/>+ 平滑滚动（修饰键缩放绕过 / 按应用关闭）]
    M --> G[2. 画布控制：Trackpad Zoom、横向滚动、<br/>Figma / Illustrator 按应用快捷键]
    G --> I[3. Input Sources：设计工具锁定 ASCII<br/>避免单键快捷键 V / R / T / A 失效]
    I --> V[4. 验证缩放、平移、Space 切换与快捷键]
```

## 1. 调校 Pointer Speed、DPI 与画布滚动

打开左侧边栏的 **Mouse**：

1. **Pointer Speed 与硬件 DPI：** 在 **Pointer & Scroll → DEVICE** 中为常用鼠标调节 **Pointer Speed**（按设备独立保存）。如果你使用兼容的罗技鼠标（如 MX Master 3S / 4 或 Lift），可同时调节其 **DPI** 滑块以匹配大屏外接显示器。注意 Pointer Speed 调节的是 macOS 指针响应，并不会改写系统的加速度曲线——在 macOS 14 及更高版本上，若偏好线性追踪，可配合系统自带的 **系统设置 → 鼠标 → 高级 → 指针加速**（Pointer Acceleration）开关使用。
2. **画布中的 Smooth Scroll：** 开启 **SMOOTH SCROLL → Enabled**，在浏览器、访达与图层面板中获得顺滑滚动。
   - **修饰键自动绕过：** 按住任意修饰键（`⌘`、`⌥`、`⌃`、`⇧` 或 `Fn`）会自动暂停平滑滚动，因此 `⌘ + 滚轮` / `⌥ + 滚轮` 缩放画布时保持干净利落的步进，不会过冲。
   - **按需配置应用覆盖：** 如果某个工具（例如 3D 视口或矢量画布）始终更适合原始滚轮输入，可在 **APP SCOPE** 中选中该应用，仅对其关闭 **Smooth Scroll**。

## 2. 映射适合画布操作的鼠标动作

需要专属快捷键时在 **APP SCOPE** 选中对应设计工具，通用导航则留在 **Global**：

| 槽位与手势 | 作用域 | 推荐动作 | 为什么好用 |
| --- | --- | --- | --- |
| `S1 · Click` / `S2 · Click` | Global | **Back** / **Forward** | 在浏览器灵感参考、设计规范与访达之间快速往返 |
| `T · Drag Left / Right` | Global | **Switch Space Left / Right** | 在画布桌面与参考资料 / Slack 桌面间一键切换 |
| `M` 或 `S2` + 滚轮 | Global / 设计应用 | **Gestures & Scrolling → Trackpad Zoom** | 按住映射按键并滚动滚轮，实现类似触控板捏合的顺滑缩放 |
| `WL / WR`（或拇指滚轮） | Global | 横向滚动（未映射默认）或 **Scroll Left / Right** | 在超宽时间轴、画框与画板间横向平移 |
| `S1 · Click` / `S2 · Click` | Figma / Sketch（App Scope） | 录制快捷键（`⇧1` 适应窗口、`⇧2` 缩放至选中项，或 `⌘\` 切换界面） | 评审画框时解放左手 |
| `S2 · Long Press`（0.5 秒） | Global | **Screenshot & Recording → Capture Selection to Clipboard** | 随时截取视觉参考并直接粘贴进画布 |

:::tip 兼容罗技鼠标的侧键配合滚轮
在 **Logi Lift** 等没有独立拇指滚轮的兼容罗技鼠标上，你可以按住已配置的侧键并滚动主滚轮，实现顺滑的横向滚动或缩放。
:::

## 3. 用 Input Sources 避免设计工具快捷键失灵

如果键盘停留在中文或其他非 ASCII 输入法下，Figma、Illustrator、Photoshop 与 Blender 中的单键工具快捷键（`V`、`R`、`T`、`F`、`A`、`Space`）会立刻失效。

打开 **Input Sources**，开启 **Automatic Switching**，并添加以下规则：

- **App Rules：**
  - `Figma` / `Sketch` / `Adobe Illustrator` / `Adobe Photoshop` / `Blender` → `ABC`（ASCII）
  - 团队沟通应用（`Slack`、`微信`、`钉钉`、`信息`）→ 你的主要沟通语言
- **Web Rules**（支持 Safari、Chrome、Edge、Brave、Opera 与 Arc——不支持 Firefox）：
  - `figma.com` → `ABC`（确保网页版 Figma 的单键快捷键同样稳定）
  - 评审白板、设计 Wiki 或反馈平台 → 团队协作语言

## 4. 可选：用 AIx 打磨微文案与评审说明

撰写界面微文案、设计说明或双语评审意见时，可打开 **AIx → Actions**，将 **Simplify**、**Polish** 与 **Translate** 固定到快捷菜单顶部。如果只希望在文档、浏览器和聊天软件中弹出选区菜单，可在 **AIx → Service** 中排除画布类应用。

## 验证清单

1. 在画布上按住 `⌘` 或 `⌥` 缩放，确认平滑滚动干净暂停。
2. 测试横向平移（拇指滚轮、滚轮倾斜或侧键滚轮）与 Space 切换。
3. 从团队聊天软件切回 Figma 并按下 `V` / `F` / `T`，确认输入法已自动切回 `ABC`。

## 相关文档

- [平滑滚动](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [指针速度与硬件 DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [应用与网站规则](/docs/input-source/app-and-website-rules)
- [AIx 文本动作](/docs/aix/overview)
