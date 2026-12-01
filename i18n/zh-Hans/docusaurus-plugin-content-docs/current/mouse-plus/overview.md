---
title: macOS 鼠标增强
sidebar_label: 概览
description: "用约 10 MB 原生 LinguaX 在 macOS 配置平滑滚动、按键与手势映射、按应用覆盖、Pointer Speed，以及罗技硬件 DPI 与 SmartShift。"
image: /img/linguax-mouse.png
keywords:
  - macOS 鼠标增强
  - Mac 第三方鼠标
  - Mac 平滑滚动
  - macOS 鼠标按键映射
  - 轻量 Mac 鼠标驱动替代
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# macOS 鼠标增强

LinguaX 的 **Mouse** 工作区让第三方 USB 与蓝牙鼠标在 macOS 上拥有媲美原生触控板的顺手体验——可调平滑滚动、丰富的按键与方向拖动手势、按应用覆盖、按设备独立保存的 Pointer Speed，以及原生罗技 HID++ 硬件控制（DPI、SmartShift 滚轮模式与电量显示）——无需厂商驱动、无需内核扩展，也无需 Electron 运行时。

## Mouse 引擎如何协作

LinguaX 通过 Universal HID 通道支持任意标准 USB 或蓝牙鼠标，并通过罗技 HID++ 或 VID:PID 配置文件为 23 款已识别型号解锁专属按键槽位与硬件控制：

```mermaid
flowchart LR
    U[任意 USB / 蓝牙鼠标] --> H[Universal HID 通道<br/>平滑滚动 · Pointer Speed · 标准按键]
    L[兼容罗技鼠标<br/>蓝牙 / Bolt / Unifying / Lightspeed / 有线 G 系列] --> HP[Logitech HID++ 通道<br/>命名槽位 · 拇指键长按 · 硬件 DPI · SmartShift · 电量]
    H --> SC[作用域解析<br/>按应用覆盖 → Global 全局基线]
    HP --> SC
    SC --> APP[你的 macOS 应用]
```

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 MX Master 3S 按键槽位、Side 2 手势列表以及包含 Pointer Speed 与硬件 DPI 的 Pointer & Scroll 面板"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 核心能力

- **[平滑滚动](/docs/mouse-plus/fundamentals/smooth-scrolling)**——用可调阻尼惯性曲线（**Min Step**、**Speed Gain**、**Duration**）取代顿挫的滚轮刻度，提供独立的 **Reverse Vertical / Reverse Horizontal** 开关（仅作用于鼠标，不影响触控板）、修饰键自动暂停（`⌘⌥⌃⇧Fn`），以及更顺滑的滚轮倾斜与拇指滚轮横向滚动。
- **[按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)**——将命名槽位（`M`、`S1–S4`、`T`、`SM`、`WL/WR`、`AR`、`G7–G9`、`Extra 1–5`）绑定到 macOS System Features、Apps & Windows、Media Control、Keyboard Shortcuts（含 `Fn` 组合、独立 `Delete` 及区分左右的修饰键）、**Apple Shortcuts**、**Toggle Scroll Wheel Mode** 与 **Modifier Hold**。
- **[手势映射](/docs/mouse-plus/fundamentals/gesture-mapping)**——在同一个按键上叠加 **Click**、**Double-Click**、**Long Press**（0.5 秒）与四向 **Directional Drag**（**Release / Threshold / Interval**），或独占绑定 **Modifier Hold**（`Fn` 或左/右 `⌘⌥⌃⇧`）用于按住说话与单手修饰键操作。
- **[指针速度与硬件 DPI](/docs/mouse-plus/fundamentals/pointer-speed)**——在任意鼠标上按设备调节 **Pointer Speed**，并在兼容罗技鼠标（无线及有线 G 系列）上独立控制 HID++ 硬件 **DPI** 与 **SmartShift** 滚轮模式切换。
- **[按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)**——保留简洁的 Global 全局基线，仅为 Xcode、Figma 或浏览器等特定应用覆盖 **Smooth Scroll 开关**或**按键手势**。
- **[设备兼容性](/docs/mouse-plus/device-compatibility)**——任意 USB 或蓝牙鼠标免驱开箱即用，同时为 **23 款型号**（19 款罗技、2 款雷蛇、1 款微软，外加 Apple Magic Mouse 2 识别）提供增强配置。

## 内置校验与配置管理工具

在 **Mouse** 工作区左侧栏的 **CONFIGURATION** 下方提供三项实用工具：

- **Test Gestures**——实时测试面板，修改映射后立即验证单击、长按与方向拖动（若按键被其他工具拦截，可直接跳转至[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)）。
- **Import / Export**——除自动 **iCloud 同步**外，支持将鼠标配置导出为文件（默认保存至 `~/Downloads`），导入时提供合并/覆盖预览。
- **Clear All Configurations**——需要重新开始时，可在 **DANGER ZONE** 中一键清空全部鼠标绑定。

## 为什么原生架构对鼠标工具至关重要

- **约 10 MB 原生 macOS 应用**——直接运行在 Apple Silicon 与 Intel 上，无内置浏览器内核，后台 CPU 占用极低。
- **休眠与唤醒恢复稳定**——显示器休眠时自动暂停蓝牙轮询以避免意外唤醒；唤醒或 Easy-Switch 切回通道后，HID++ 控制（按键、DPI、SmartShift）自动恢复。
- **清晰的隐私边界**——鼠标事件拦截与映射完全在 Mac 本机处理，无需账号，不收集行为遥测。详见[隐私与安全](/docs/reference/privacy-and-security)。

## 相关文档

- [首次运行](/docs/getting-started/first-run)
- [如何映射 macOS 鼠标侧键](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [macOS 上的 Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)
- [Mos、LinearMouse 与 Mac Mouse Fix 对比](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)
- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
