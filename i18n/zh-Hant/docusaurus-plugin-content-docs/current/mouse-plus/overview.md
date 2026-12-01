---
title: "macOS 滑鼠增強"
sidebar_label: "概覽"
description: "在約 10 MB 原生 LinguaX 中設定平滑捲動、按鍵與手勢映射、個別 App 覆寫、Pointer Speed 與 Logitech 硬體 DPI／SmartShift。"
image: /img/linguax-mouse.png
keywords:
  - macOS 滑鼠增強
  - Mac 第三方滑鼠
  - Mac 平滑捲動
  - macOS 滑鼠按鍵映射
  - Mac 輕量滑鼠工具
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# macOS 滑鼠增強

LinguaX 的 **Mouse** 工作區為 macOS 上的第三方 USB 與藍牙滑鼠帶來原生等級的操作體驗——可調式平滑捲動、豐富的按鍵與方向拖曳手勢、個別 App 覆寫、依裝置儲存的 Pointer Speed，以及原生 Logitech HID++ 硬體控制（DPI、SmartShift 滾輪模式與電量顯示）——全程不需要廠商驅動程式、核心延伸功能或 Electron 執行環境。

## Mouse 引擎運作架構

LinguaX 透過通用 HID 路徑處理任何標準 USB 或藍牙滑鼠，並針對 23 款可辨識型號透過 Logitech HID++ 或 VID:PID 設定檔解鎖專屬按鍵槽位與硬體控制：

```mermaid
flowchart LR
    U["任意 USB / 藍牙滑鼠"] --> H["通用 HID 路徑<br/>平滑捲動 · Pointer Speed · 標準按鍵"]
    L["相容 Logitech 滑鼠<br/>藍牙 / Bolt / Unifying / Lightspeed / 有線 G 系列"] --> HP["Logitech HID++ 路徑<br/>具名槽位 · 拇指鍵長按 · 硬體 DPI · SmartShift · 電量"]
    H --> SC["作用範圍解析<br/>個別 App 覆寫 → 全域基準"]
    HP --> SC
    SC --> APP["你的 macOS App"]
```

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 MX Master 3S 按鍵槽位、Side 2 手勢清單，以及含 Pointer Speed 與硬體 DPI 的 Pointer & Scroll 控制項"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 核心能力

- **[平滑捲動](/docs/mouse-plus/fundamentals/smooth-scrolling)**——以可調阻尼曲線（**Min Step**、**Speed Gain**、**Duration**）取代段落跳格捲動，提供獨立的 **Reverse Vertical / Reverse Horizontal** 開關（僅作用於滑鼠，不影響軌跡板）、按住修飾鍵自動暫停平滑（`⌘⌥⌃⇧Fn`），以及更流暢的滾輪傾斜／拇指滾輪水平捲動。
- **[按鍵與側鍵映射](/docs/mouse-plus/fundamentals/button-mapping)**——將具名槽位（`M`、`S1–S4`、`T`、`SM`、`WL/WR`、`AR`、`G7–G9`、`Extra 1–5`）映射到 macOS System Features、Apps & Windows、Media Control、Keyboard Shortcut（含 `Fn` 組合、獨立 `Delete` 與左右修飾鍵）、**Apple 捷徑**、**Toggle Scroll Wheel Mode** 與 **Modifier Hold**。
- **[手勢映射](/docs/mouse-plus/fundamentals/gesture-mapping)**——在同一顆按鍵上疊加 **Click**、**Double-Click**、**Long Press**（0.5 秒）與四方向 **Directional Drag**（**Release / Threshold / Interval**），或指派獨佔的 **Modifier Hold**（`Fn` 或左／右 `⌘⌥⌃⇧`）進行按住說話與單手修飾鍵操作。
- **[指標速度與硬體 DPI](/docs/mouse-plus/fundamentals/pointer-speed)**——為任意滑鼠調整依裝置儲存的 **Pointer Speed**，並在相容的 Logitech 滑鼠（無線與有線 G 系列）上使用獨立的 HID++ 硬體 **DPI** 與 **SmartShift** 滾輪模式切換。
- **[個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)**——維持簡潔的 Global 基準設定，僅針對 Xcode、Figma 或瀏覽器等特定 App 覆寫 **Smooth Scroll 開關**或**按鍵手勢**。
- **[裝置相容性](/docs/mouse-plus/device-compatibility)**——任意 USB 或藍牙滑鼠免驅動即享基礎功能，並為 **23 款型號**提供增強設定檔（19 款 Logitech、2 款 Razer、1 款 Microsoft，以及 Apple Magic Mouse 2 辨識）。

## 內建驗證與管理工具

在 **Mouse** 工作區左欄的 **CONFIGURATION** 下方提供：

- **Test Gestures**——即時測試面板，立即驗證單擊、長按與方向拖曳（若按鍵遭其他工具攔截，旁邊可直達[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)）。
- **Import / Export**——除了自動 **iCloud 同步**之外，也能將滑鼠設定匯出成檔案備份（預設 `~/Downloads`），或在匯入時預覽並選擇合併或覆蓋。
- **Clear All Configurations**——想從頭設定時，可在 **DANGER ZONE** 中乾淨清除滑鼠綁定。

## 為什麼滑鼠工具需要原生開發

- **約 10 MB 原生 macOS App**——直接原生執行於 Apple Silicon 與 Intel，無內嵌瀏覽器引擎，背景 CPU 佔用極低。
- **睡眠喚醒穩定恢復**——顯示器睡眠期間會暫停藍牙輪詢以避免異常喚醒，並在喚醒或 Easy-Switch 切換頻道後自動恢復 HID++ 控制（按鍵、DPI、SmartShift）。
- **清楚的隱私邊界**——滑鼠事件攔截與映射都在你的 Mac 本機執行，免帳號且不收集行為遙測。詳見[隱私權與安全性](/docs/reference/privacy-and-security)。

## 相關文件

- [首次啟動](/docs/getting-started/first-run)
- [如何在 macOS 映射滑鼠側鍵](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [macOS 上的 Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)
- [Mos、LinearMouse 與 Mac Mouse Fix 比較](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)
- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
