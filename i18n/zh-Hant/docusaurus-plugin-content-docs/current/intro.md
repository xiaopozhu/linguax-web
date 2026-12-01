---
title: "簡介"
description: "LinguaX 文件：約 10 MB 原生 macOS 工具，整合滑鼠增強、鍵盤自動化、輸入法自動切換與 AIx 文字動作。"
image: /img/linguax-mouse.png
keywords:
  - LinguaX 文件
  - LinguaX 說明文件
  - Mac 滑鼠工具
  - Mac 輸入法自動切換
  - LinguaX AIx
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

LinguaX 是一款約 10 MB 的原生 macOS 工具，圍繞四項獨立能力打造：**Mouse** 滑鼠增強、**Keyboard** 鍵盤快捷鍵與自動化、**Input Sources** 輸入法自動切換，以及 **AIx** 文字動作——全部整合在一個簡潔、免驅動程式的 App 之中。

每個模組都能獨立運作。你可以只用 LinguaX 來馴服第三方滑鼠、只用它讓鍵盤輸入法在各個 App 與網站間自動對齊，或是將四項能力結合在同一個輕量原生程序裡。

## 工作區一覽

左側導覽列提供五個平級工作區的直接入口（視窗右上角另附全域 **Pause** 暫停開關）：

| 側邊欄項目 | 涵蓋功能 | 開始閱讀 |
| --- | --- | --- |
| **Mouse** | 平滑捲動、按鍵與手勢映射、個別 App 覆寫、Pointer Speed，以及 Logitech 硬體 DPI／SmartShift | [Mouse 概覽](/docs/mouse-plus/overview) |
| **Keyboard** | 全域快捷鍵、9 顆 Logitech 消費性按鍵、預設文字貼上、AppleScript 範本與 Apple 捷徑 | [快捷鍵與熱鍵](/docs/concepts/shortcut-and-hotkeys) |
| **Input Sources** | 依 App 與瀏覽器網域自動切換輸入法，以及直達切換快捷鍵 | [輸入法自動切換](/docs/input-source/auto-switch) |
| **AIx** | 使用 LinguaX AI 或 Your API 對選取文字執行翻譯、潤飾、校對、簡化、擴寫或摘要 | [AIx 文字動作](/docs/aix/overview) |
| **General** | 登入時啟動、選單列圖示顯示、動作確認提示、權限、授權與 Diagnostics Center | [首次啟動](/docs/getting-started/first-run) |

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 MX Master 3S 按鍵槽位、手勢映射與 Pointer & Scroll 控制項"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 從這裡開始

初次使用 LinguaX？以下三篇短指南可帶你從下載一路完成經過驗證的日常設定：

1. [安裝指南](/docs/getting-started/installation)——透過 Homebrew Cask 或拖曳到「應用程式」，不到一分鐘完成安裝。
2. [首次啟動](/docs/getting-started/first-run)——授予 macOS 權限（含 macOS 27.3 說明）並驗證第一條規則。
3. [快速導覽](/docs/getting-started/quick-tour)——五分鐘走過全部五個側邊欄工作區。

想直接套用對應角色的設定藍圖？請參閱[開發者設定指南](/docs/getting-started/setup-for-developers)或[設計師設定指南](/docs/getting-started/setup-for-designers)。

## 依目標選擇核心指南

### 設定你的滑鼠

- [Mouse 概覽](/docs/mouse-plus/overview)——核心功能、原生架構，以及通用 HID 與 Logitech HID++ 的差異。
- [平滑捲動](/docs/mouse-plus/fundamentals/smooth-scrolling)——Min Step、Speed Gain、Duration、修飾鍵暫停平滑，以及獨立的垂直／水平方向反轉。
- [按鍵映射](/docs/mouse-plus/fundamentals/button-mapping)與[手勢映射](/docs/mouse-plus/fundamentals/gesture-mapping)——單擊、雙擊、0.5 秒長按、四方向拖曳（Release / Threshold / Interval）與 Modifier Hold。
- [指標速度與硬體 DPI](/docs/mouse-plus/fundamentals/pointer-speed)——依裝置儲存的 Pointer Speed，以及 Logitech HID++ 硬體 DPI 與 SmartShift。
- [相容型號](/docs/mouse-plus/device-compatibility)——適用任意 USB／藍牙滑鼠的基礎支援、23 款增強辨識型號，以及個別型號設定指南。

### 自動化鍵盤與輸入法

- [快捷鍵與熱鍵](/docs/concepts/shortcut-and-hotkeys)——Media & System、Apps & Content、Automation，以及單鍵／Logitech 消費性按鍵觸發。
- [AppleScript 與 Apple 捷徑](/docs/keyboard/applescript-and-shortcuts)——本機 AppleScript（3 個內建範本）與 Apple 捷徑整合。
- [輸入法自動切換](/docs/input-source/auto-switch)與[App 與網站規則](/docs/input-source/app-and-website-rules)——優先順序一律為 **Web Rule > App Rule > Default Source**（支援 Safari、Chrome、Edge、Brave、Opera 與 Arc；Firefox 不支援網域規則）。

<ThemedImage
  alt={"LinguaX Input Sources 工作區顯示 App Rules 與全域 Automatic Switching 設定"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

### 語音輸入與 AIx 文字動作

- [Mac 按住說話語音輸入](/docs/push-to-talk/push-to-talk-voice-typing-mac)——將滑鼠側鍵設為按住 **Fn（地球）** 鍵或左右修飾鍵，搭配 macOS 聽寫、Typeless、Wispr Flow 或 superwhisper。
- [AIx 文字動作](/docs/aix/overview)——六項內建寫作動作、自訂提示詞、Quick Test，以及自帶 API（API Key 儲存於 macOS 鑰匙圈）。

## 為什麼選擇 LinguaX

- **原生輕量**——約 10 MB 的原生 macOS App（支援 Apple Silicon 與 Intel），無 Electron 執行環境、無核心延伸功能、無廠商驅動程式負擔。
- **清楚的隱私邊界**——核心滑鼠、鍵盤與輸入法處理皆在你的 Mac 本機執行，免帳號且不收集行為遙測。下載、更新與授權驗證會使用網路；iCloud 設定同步為選用功能；AIx 僅在你主動呼叫動作並同意傳輸時才會傳送所選文字。詳見[隱私權與安全性](/docs/reference/privacy-and-security)。
- **免驅動相容性**——基礎滑鼠功能開箱即支援任意 USB 或藍牙滑鼠，並針對 23 款型號提供增強辨識與 HID++ 硬體控制。
- **誠實透明的定價**——**30 天完整功能試用**，之後為 **[$9.9 一次買斷的永久授權](/docs/reference/trial-vs-lifetime)**，涵蓋 **3 台裝置**（無訂閱制）。託管的 **LinguaX AI** 使用點數，亦可連接 **Your API**，不消耗任何 LinguaX 點數。

:::note 來自作者的一段小話
我做 LinguaX 的起心動念很單純：以前想在 Mac 上把第三方滑鼠和輸入法調順手，選單列得同時掛著四五個小工具，不只互相搶權限，Mac 一休眠醒來還動不動罷工。如果你好奇它背後的設計取捨與故事，歡迎閱讀[為什麼我要做 LinguaX](/docs/reference/why-linguax)。
:::

## 從其他工具移轉？

- [Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)——取代 Electron 套件，同時保留硬體 DPI 與 SmartShift。
- [Mos、LinearMouse 與 Mac Mouse Fix 比較](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)——比較單一功能的免費工具與統一的原生 App。
- [MX Master 3S：從 Logi Options+ 移轉](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)——逐步移轉教學。

需要協助嗎？歡迎查閱[一般常見問題](/docs/reference/faq-general)、[疑難排解](/docs/troubleshooting/common-issues)，或寄信至 [hello@linguax.app](mailto:hello@linguax.app)。
