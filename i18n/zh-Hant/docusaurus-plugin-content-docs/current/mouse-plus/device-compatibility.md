---
title: "裝置相容性"
sidebar_label: "概覽"
description: "了解 LinguaX 如何在 macOS 辨識滑鼠：任意 USB／藍牙滑鼠基礎支援、23 款增強型號、無線與有線 Logitech HID++ 控制及接收器配對。"
keywords:
  - Mac 滑鼠免驅動程式
  - Logitech HID++ macOS
  - Mac 藍牙滑鼠電量
  - Logi Options+ 替代方案 Mac
  - Logitech 接收器 macOS
---

# 裝置相容性

LinguaX 適用於 macOS 上的**任何 USB 或藍牙滑鼠**——不需要核心延伸功能、廠商驅動程式或帳號。插上或配對滑鼠即可立即使用平滑捲動、依裝置儲存的 Pointer Speed 與標準按鍵映射，而 **23 款增強辨識型號**更進一步解鎖專屬按鍵配置與硬體控制。

## 三層相容性對照表

| 功能 | Logitech HID++（無線與有線 G 系列） | VID:PID 設定檔（非 Logitech） | 通用 HID（任意未列清單滑鼠） |
| --- | :---: | :---: | :---: |
| 平滑捲動與垂直／水平方向反轉 | 支援 | 支援 | 支援 |
| 依裝置儲存的 Pointer Speed | 支援 | 支援 | 支援 |
| 標準按鍵（`M`、`S1`、`S2`） | 支援 | 支援 | 支援（單擊層級） |
| 型號示意圖與具名額外槽位（`T`、`SM`、`WL/WR`、`AR`、`G7–G9`） | 支援（依型號而定） | 支援（依型號而定） | 僅標準槽位 |
| 拇指鍵（`T`）長按（Long Press） | 支援 | — | — |
| 硬體 **DPI** 與 **SmartShift** 滾輪模式 | 相容 Logitech 型號（藍牙、Bolt、Unifying、Lightspeed 與有線 G 系列） | — | — |
| 電量顯示 | 支援（HID++ 與 BLE 電量服務） | 僅 BLE 電量服務 | 僅 BLE 電量服務（有線 USB 無電量） |

## 23 款型號的增強辨識 {#any-mouse-plus-enhanced-recognition-for-23-models}

LinguaX 內建 **23 款型號**的辨識清單（與互動式 **[Mac 滑鼠相容性資料庫](/tools/mouse-compatibility)** 直接同步，可在該頁面檢視每款型號的 USB 識別碼與精確可設定槽位）：

- **Logitech（19 款）：**MX Master、MX Master 2S、MX Master 3、MX Master 3S、MX Master 4；MX Anywhere 2、MX Anywhere 2S、MX Anywhere 3、MX Anywhere 3S；M720 Triathlon、M750、M750 L、M850 L（一般版）、M585 / M590、Lift、POP Mouse；G502 X、G502 HERO、G502 Proteus Spectrum、G305 LIGHTSPEED。
- **其他品牌（4 款）：**Microsoft Surface Precision、Razer Viper Ultimate、Razer DeathAdder V3、Apple Magic Mouse 2（系統可辨識並刻意隱藏，詳見下方說明）。

### 值得注意的型號細節

- **Logitech M850 L（一般版，PID `0xB049`）：**提供四個可設定槽位——滾輪中鍵（`M`）、上一頁（`S1`）、下一頁（`S2`），以及頂部 DPI／指標速度鍵（`T`）。此處 `T` 代表頂部按鍵而非拇指支撐區按鍵。商用版目前不在辨識清單內，且映射頂部 DPI 鍵與硬體 DPI 調整為兩項不同功能。
- **G502 X、G502 HERO 與 G502 Proteus Spectrum：**各有九個可設定槽位，包含具名的 **G7 / G8 / G9** 按鍵。有線 USB G 系列型號（如 G502 HERO）支援按鍵擷取、睡眠喚醒恢復，以及在 App 內調整硬體 **DPI**。
- **G102 LIGHTSYNC：**目前不在 23 款辨識清單內。基礎捲動、Pointer Speed 與標準按鍵皆透過通用 HID 運作；其板載 DPI 鍵預設由韌體處理，不保證可直接映射。
- **Apple Magic Mouse 2：**內部可辨識以便 LinguaX 刻意將其從裝置清單隱藏——它提供 **0** 個可映射按鍵槽位，且 macOS 原生已完整驅動其 Multi-Touch 觸控表面。
- **MX Ergo、G Pro X Superlight 與 G Pro X Superlight 2：**不在 23 款清單內，因此透過**通用 HID** 引擎運作（平滑捲動、Pointer Speed 與單擊層級的側鍵映射，不含型號專屬額外槽位）。由於許多 Mac 使用者日常使用這些型號，我們仍在下方提供對應的設定指南。

型號會透過 VID:PID 與 Logitech HID++／BLE 自動偵測，若遇到未辨識的衍生版本但按鍵配置與已知型號相符，也提供手動綁定型號選項。

## 各型號 Mac 設定指南

想找針對特定滑鼠撰寫的設定教學？

- [MX Master 4](/docs/mouse-plus/models/mx-master-4)——8 個可設定槽位，包含 **Actions Ring（`AR`）**
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) 與 [MX Master 3](/docs/mouse-plus/models/mx-master-3)——7 個槽位，含拇指鍵（`T`）、拇指滾輪（`WL/WR`）與 MagSpeed（`SM`）
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) 與 [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3)——精巧行動配置與 MagSpeed（`SM`）
- [Logi Lift](/docs/mouse-plus/models/logitech-lift)——垂直人體工學設計，支援側鍵捲動與頂部 `T` 鍵
- [Logitech G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) 與 [G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2)——免 G HUB 的通用 HID 設定
- [MX Ergo](/docs/mouse-plus/models/mx-ergo)——通用 HID 軌跡球設定

## 無線接收器、藍牙與有線連線

無須安裝 Logi Options+ 或 G HUB，LinguaX 即可支援 Logitech 全系列連線方式：

- **Logi Bolt**——MX Master 3S/4、MX Anywhere 3S 與 Lift 所採用的新一代安全接收器。
- **Logitech Unifying**——M720、M585/M590 與早期 MX 型號隨附的經典接收器。
- **LIGHTSPEED**——G 系列低延遲接收器（G502 X / G305 支援增強 HID++；G Pro X Superlight / Superlight 2 走通用 HID）。
- **藍牙（BLE）**——相容 Logitech 型號支援完整 HID++，具自動睡眠喚醒恢復與顯示器睡眠省電暫停。
- **有線 USB**——任意有線滑鼠即插即用，並支援有線 Logitech G 系列的按鍵擷取與硬體 DPI 調整。

想在不安裝廠商軟體的情況下配對或取消配對 Logitech Bolt 或 Unifying 接收器？歡迎使用我們的**[瀏覽器內 Logitech 配對工具](/tools/pair-logitech-receiver)**（支援 Chrome 與 Edge）。

**你的型號不在 23 款清單內？**你的滑鼠仍可透過通用 HID 使用平滑捲動、Pointer Speed 與單擊層級按鍵映射。如需申請新增型號設定檔，請將裝置名稱與診斷匯出檔寄至 [hello@linguax.app](mailto:hello@linguax.app)。

## 相關文件

- [Mac 滑鼠相容性資料庫](/tools/mouse-compatibility)
- [指標速度與硬體 DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [macOS 上的 Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)
- [不使用 Logi Options+ 設定 MX Master 3S](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)
