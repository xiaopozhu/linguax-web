---
title: "快速導覽"
description: "五分鐘帶你走過 LinguaX 左側五個工作區：Mouse、Keyboard、Input Sources、AIx 與 General。"
image: /img/linguax-settings.png
keywords:
  - LinguaX 快速導覽
  - LinguaX 導覽教學
  - Mac 滑鼠 App 導覽
  - LinguaX 介面指南
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 快速導覽

這份導覽會帶你走過 LinguaX 全部五個側邊欄工作區，讓你快速掌握每個控制項的位置，並在約五分鐘內驗證整體設定。

## 1. Mouse——裝置、手勢與 Pointer & Scroll

開啟 **Mouse**（側邊欄第一個圖示）。介面將目前滑鼠的所有控制項並排呈現：

- **左欄：**已連線裝置狀態（型號、連線方式，以及支援 BLE／Logitech HID++ 滑鼠的電量）、互動式按鍵示意圖、**Test Gestures**、**Import / Export**，以及 **Clear All Configurations**。
- **中欄：****APP SCOPE**（`Global` 或個別 App 覆寫）以及目前選取按鍵槽位的完整手勢清單（`Click`、`Double-Click`、`Long Press`、`Modifier Hold` 與四方向 `Directional Drag`）。
- **右欄（`Pointer & Scroll`）：**依裝置儲存的 **Pointer Speed**（相容的 Logitech 滑鼠另顯示獨立的硬體 **DPI** 滑桿）、全域 **Smooth Scroll**（`Enabled`、`Min Step`、`Speed Gain`、`Duration`），以及 **Reverse Vertical / Reverse Horizontal** 開關。

**1 分鐘檢查：**開啟 Smooth Scroll，將一顆側鍵（`S1` 或 `S2`）綁定到 **Mission Control**，並在 **Test Gestures** 中確認觸發正常。

## 2. Keyboard——全域快捷鍵與自動化

開啟 **Keyboard**，可在 **Media & System**、**Apps & Content** 與 **Automation** 三個分類中管理鍵盤觸發動作，或在 **All Shortcuts** 一次檢視全部設定。右側 **Shortcut Overview** 欄會確認全域快捷鍵是否處於就緒狀態。

<ThemedImage
  alt={"LinguaX Keyboard 工作區顯示依 Media & System、Apps & Content 與 Automation 分組的 All Shortcuts"}
  sources={{
    light: useBaseUrl('/img/linguax-keyboard.png'),
    dark: useBaseUrl('/img/linguax-keyboard-dark.png'),
  }}
  width="640"
/>

**1 分鐘檢查：**點按 **+ Add**，將一組快捷鍵綁定到 **Toggle Dark Mode** 或內建的 **Clear Pasteboard** AppleScript 範本，實際觸發一次確認。

## 3. Input Sources——App 規則、網站規則與直達快捷鍵

開啟 **Input Sources**，讓鍵盤輸入法自動符合目前的使用情境：

- **Overview：**目前啟用的輸入法與自動切換狀態。
- **Shortcuts：**直接跳轉至指定輸入法的熱鍵（不需反覆輪切）。
- **App Rules：**為個別 App 指定預設輸入法（不需要輔助使用權限）。
- **Web Rules：**依網域覆寫瀏覽器的輸入法（優先精確比對主機名稱，再回退父網域，例如 `mail.google.com` → `google.com`，並自動移除 `www.`）。支援 Safari、Chrome、Edge、Brave、Opera 與 Arc——不支援 Firefox。
- **Source Settings（右欄）：**全域 **Automatic Switching** 總開關與 **Default Source** 預設輸入法。

**1 分鐘檢查：**新增一條 App 規則（例如程式碼編輯器 → `ABC`）與一條網站規則，接著在視窗與瀏覽器分頁間切換測試。

## 4. AIx——對選取文字執行動作

開啟 **AIx**，即可在支援選取讀取的 App 中對選取文字執行專注的寫作動作（**Polish**、**Proofread**、**Simplify**、**Expand**、**Translate**、**Summarize**，以及自訂提示詞）：

- **Overview：**檢視服務狀態、切換選取選單開關，並用 **Quick Test** 測試短文字（上限 20,000 字元；不會保存測試正文）。
- **Actions：**將常用動作釘選到快捷選單頂部，並拖曳調整排序。
- **Service：**選擇 **LinguaX AI**（使用點數）或 **Your API**（OpenAI 相容端點，API Key 儲存在 macOS 鑰匙圈），檢視文字傳輸同意設定，並排除不希望顯示選單的 App。
- **Activity：**檢視最近 7 天的本機中繼資料（不保存輸入或輸出正文）。

**1 分鐘檢查：**開啟 **AIx → Service** 檢視或設定服務，再於 **AIx → Overview → Quick Test** 輸入一句話測試。

## 5. General——一般行為、權限、授權與支援

開啟 **General**（齒輪圖示）管理全 App 設定：

- **General：****Enable LinguaX**（與右上角 **Pause** 膠囊開關同步）、**Launch at Login**、**Show Menu Bar Icon**、**Automatic Updates**、**Show Action Feedback** 與 **App Language**。
- **Permissions：**即時權限狀態，並可一鍵透過 **Open Settings** 前往 **Accessibility** 與 **Input Monitoring** 設定頁。
- **About & License：**目前版本、試用或永久授權狀態與啟用資訊。
- **Support：**開啟 **Diagnostics Center**，在遇到異常時擷取並匯出診斷記錄。

<ThemedImage
  alt={"LinguaX General 設定畫面顯示 Enable LinguaX、Launch at Login、Show Menu Bar Icon、Automatic Updates 與 Show Action Feedback"}
  sources={{
    light: useBaseUrl('/img/linguax-settings.png'),
    dark: useBaseUrl('/img/linguax-settings-dark.png'),
  }}
  width="640"
/>

## 下一步閱讀

- [開發者設定指南](/docs/getting-started/setup-for-developers)或[設計師設定指南](/docs/getting-started/setup-for-designers)——可直接套用的角色配置
- [Mouse 概覽](/docs/mouse-plus/overview)——深入探索捲動、手勢與硬體 DPI
- [快捷鍵與熱鍵](/docs/concepts/shortcut-and-hotkeys)——動作分類、Logitech 消費性按鍵與 AppleScript
- [AIx 文字動作](/docs/aix/overview)——Translate、Polish 與 Your API 完整設定
