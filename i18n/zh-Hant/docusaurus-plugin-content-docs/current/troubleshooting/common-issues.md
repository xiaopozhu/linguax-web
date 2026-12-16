---
title: "常見問題排解"
description: "排解 macOS 上 LinguaX 常見問題：滑鼠動作、輸入法切換、瀏覽器網域規則、腳本、AIx 選取選單與 macOS 27.3 權限。"
keywords:
  - LinguaX 沒反應
  - Mac 輸入法沒自動切換
  - LinguaX 疑難排解
  - LinguaX 網站規則無效
---

# 常見問題排解

使用本頁快速定位並解決 **Mouse**、**Keyboard**、**Input Sources** 與 **AIx** 最常見的使用問題。

## 滑鼠相關問題

捲動、側鍵、手勢、Pointer Speed / DPI 與裝置辨識設有專屬的依症狀排解指南：
- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)

**安裝 LinguaX 後按鍵或捲動立刻失效？**可能是另一個滑鼠工具（Logi Options+、Mac Mouse Fix、BetterMouse、Mos、LinearMouse）正在攔截相同的事件串流。撤銷另一個工具的「輸入監控」權限通常可立即解決——詳見[解決 macOS 滑鼠工具衝突](/docs/troubleshooting/conflicts-with-other-tools#mouse-utility-conflict)。

## 1. 切換 App 後輸入法沒有自動切換

快速檢查：
- 確認 LinguaX 正在執行（查看選單列圖示；若你在 **General → General** 關閉了 **Show Menu Bar Icon**，請從 Spotlight 或 Finder 重新開啟 LinguaX）。
- 確認右上角 **Pause** 膠囊開關**未**處於暫停狀態（**General → General → Enable LinguaX** 為開啟）。
- 確認 **Input Sources → Source Settings → Automatic Switching** 已開啟。

解決方式：
1. 檢查 **Input Sources → App Rules**，確認目標 App 已對應到正確的輸入法。
2. 結束與 LinguaX 同時執行的其他輸入法自動切換工具。
3. 先切換到 Finder 再切回目標 App 進行驗證。

## 2. 瀏覽器網站（網域）規則沒有觸發

快速檢查：
- **瀏覽器是否受支援？**Web Rules 支援 **Safari、Chrome、Edge、Brave、Opera 與 Arc**。**Firefox 不支援**網域規則。
- **已授予輔助使用權限？**App Rules 不需要輔助使用權限，但 Web Rules 需要。在 **macOS 27.3+** 上，請確認已在 **System Settings → Privacy & Security → System & App Protection Override** 加入 LinguaX 並選擇 **Override System Protections**（不要選 **Choose Apps**）——詳見[macOS 權限](/docs/troubleshooting/permissions-on-macos#macos-27-3)。
- **網域格式是否正確？**只需輸入網域本身（例如 `google.com` 或 `docs.example.com`），不要包含 `https://` 或路徑。

解決方式：
1. 在 **General → Permissions** 確認 **Accessibility** 顯示為 **Granted**。
2. 檢查是否有更精確的主機規則覆寫了父網域規則。
3. 若仍在使用早期 macOS 27.3 測試版且規則**僅在 Safari** 失效，請更新至 macOS 27.3 正式版（Apple 已在正式版修復該 WebKit 互動問題，詳見[macOS 權限](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。

## 3. 鍵盤快捷鍵、AppleScript 或 Apple 捷徑失效

快速檢查：
- 確認 **Keyboard → Shortcut Overview** 顯示 **Global Shortcuts · Ready**，且 **General → Permissions** 中的 **Input Monitoring** 為 **Granted**。
- 確認該熱鍵未被 macOS（`⌘ Space`、`⌘ Tab`）或其他工具佔用。

解決方式：
1. 若為自訂腳本，請先測試**三個內建 AppleScript 範本**之一（`Restart Dock`、`Copy Current Path`、`Clear Pasteboard`）。
2. 當腳本控制 **Finder** 或 **System Events** 時，請允許 macOS 彈出的**自動化（Automation）**授權提示。
3. 若透過 `do shell script` 呼叫外部指令，請使用完整執行檔路徑（例如 `/opt/homebrew/bin/...`）。詳見[AppleScript 與 Apple 捷徑](/docs/keyboard/applescript-and-shortcuts)。

## 4. AIx 選取選單未出現或執行失敗

快速檢查：
- **選單已開啟且已同意傳輸？**開啟 **AIx → Overview**（確認選取選單已啟用）與 **AIx → Service**（確認已同意目前所選服務的文字傳輸條款；切換服務會重設同意狀態）。
- **App 是否在排除清單？**確認目前前景 App 不在 **AIx → Service** 的排除清單中。
- **授權與限制：**確認 LinguaX 授權有效、選取文字未超過 **20,000 字元**，且在 **Your API** 模式下端點網址、模型名稱與 API Key 皆正確無誤。
- **瀏覽器存取：**在 **AIx → Service** 啟用瀏覽器文字存取並允許相關的自動化提示。

## 建議排錯順序

```mermaid
flowchart TD
    S(["功能沒有觸發"]) --> A{"LinguaX 正在執行<br/>且未暫停？"}
    A -- 否 --> R1["開啟 LinguaX 並恢復運作<br/>右上角 Pause / Enable LinguaX"]
    A -- 是 --> P{"General → Permissions：<br/>輔助使用與輸入監控皆為 Granted？"}
    P -- 否 --> R2["授予權限<br/>macOS 27.3：Override System Protections<br/>然後結束並重新開啟"]
    P -- 是 --> M{"規則／映射／作用範圍<br/>設定正確？"}
    M -- 否 --> R3["檢查 APP SCOPE、Web Rule 網域<br/>或瀏覽器支援（不支援 Firefox）"]
    M -- 是 --> O{"有其他滑鼠或輸入法<br/>工具在執行？"}
    O -- 是 --> R4["執行隔離測試並<br/>撤銷衝突工具權限"]
    O -- 否 --> LG["開啟 General → Support →<br/>Diagnostics Center 並匯出診斷記錄"]
```

## 仍未解決？

- [macOS 權限](/docs/troubleshooting/permissions-on-macos)
- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
- [與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)
- [記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)——匯出診斷包並寄信至 [hello@linguax.app](mailto:hello@linguax.app)
