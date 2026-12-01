---
title: "記錄與診斷"
description: "從 General → Support 開啟 LinguaX Diagnostics Center，安全擷取並匯出診斷記錄，寄送清晰的問題回報至 hello@linguax.app。"
keywords:
  - LinguaX 記錄
  - LinguaX 診斷
  - LinguaX 問題回報
  - LinguaX 支援信箱
---

# 記錄與診斷

當滑鼠按鍵、捲動手勢、輸入法規則或 AIx 動作出現異常時，從 **Diagnostics Center** 匯出一份診斷包，能幫助我們在幾分鐘內精準定位原因，省去數天來回溝通。

## 開啟 Diagnostics Center {#how-to-enable-diagnostics-in-release-build}

### 擷取與匯出 {#session-unlock-from-settings}

1. 開啟 LinguaX，前往左側欄的 **General → Support**。
2. 點按 **Diagnostics** 下的 **Diagnostics Center**。面板一開啟就會自動開始擷取。
3. **保持 Diagnostics Center 面板開啟**，同時重現問題一到兩次（例如按下無反應的側鍵，或在兩個瀏覽器分頁之間切換）。
4. 點按 **Export Diagnostics** 儲存診斷包，接著關閉面板——關閉面板後會自動停止擷取。
5. 將匯出的診斷包與重現步驟寄送至 **[hello@linguax.app](mailto:hello@linguax.app)**。

```mermaid
flowchart TD
    S["General → Support"] --> D["開啟 Diagnostics Center<br/>（自動開始擷取）"]
    D --> R["保持面板開啟並<br/>重現遇到的問題"]
    R --> E["點按 Export Diagnostics<br/>並關閉面板（自動停止擷取）"]
    E --> A["將診斷包與重現步驟寄至<br/>hello@linguax.app"]
```

### Diagnostics Center 會記錄哪些內容（以及排除哪些內容）

Diagnostics Center 顯示並匯出三項技術檢視資料：
- **生命週期摘要（Lifecycle summary）**——App 版本、macOS 版本、權限狀態與睡眠／喚醒紀錄。
- **裝置能力矩陣（Device capability matrix）**——已連線滑鼠、VID:PID、連線路徑（藍牙 / Bolt / Unifying / LIGHTSPEED / 有線 USB）與偵測到的 HID++ 能力。
- **即時事件串流（Real-time event stream）**——面板開啟期間的即時按鍵／手勢／捲動／規則事件。

:::info 診斷匯出的隱私保護
診斷匯出包僅包含應用程式與裝置記錄，**不包含**你的鍵盤輸入文字、剪貼簿內容、AIx 輸入／輸出正文或授權檔案內容。不過，附上螢幕截圖時仍請避免露出密碼或機密個資。
:::

## 問題回報檢查清單

寄信至 **[hello@linguax.app](mailto:hello@linguax.app)** 時，請視問題類型附上以下資訊：

- **環境資訊：**LinguaX 版本（顯示於左下角或 **General → About & License**）與 macOS 版本。
- **Mouse 問題：**確切滑鼠型號、連線方式（藍牙 / Bolt / Unifying / LIGHTSPEED / 有線 USB），以及是否安裝了其他滑鼠工具。
- **Input Sources 問題：**受影響的 App 或瀏覽器名稱、受影響的網域（若為 Web Rule），以及預期與實際輸入法。
- **AIx 問題：**服務模式（**LinguaX AI** 或 **Your API**）、前景 App，以及確切的錯誤訊息文字。
- **簡潔的重現步驟：**
  1. 開啟 `<App 或網站>`。
  2. 執行 `<動作，或從 A 切換到 B>`。
  3. **預期結果：**`<應該發生的行為>`。
  4. **實際結果：**`<實際發生的行為>`。

## 寄送前快速確認

1. 確認 **General → Permissions** 中的 **Accessibility** 與 **Input Monitoring** 皆為 **Granted**。
2. 結束並重新開啟 LinguaX 一次，以排除系統更新後的過期狀態。
3. 若與滑鼠相關，請先在 **Mouse → Test Gestures** 測試一次。

## 回饋獎勵政策

寄往 **[hello@linguax.app](mailto:hello@linguax.app)** 的信件會直接送達作者信箱，沒有機器人客服，也沒有層層轉接的工單佇列。LinguaX 裡大半的硬體相容與 macOS 系統修正，都是使用者花兩分鐘匯出診斷包幫忙找出的。

若你的 Bug 回報或功能建議獲採納並隨 LinguaX 正式版本發布，Ermulin Studio 將贈送 **1 年授權**作為感謝。

## 相關文件

- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
- [常見問題排解](/docs/troubleshooting/common-issues)
- [macOS 權限](/docs/troubleshooting/permissions-on-macos)
- [與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)
