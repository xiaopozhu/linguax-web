---
title: "macOS 權限"
description: "了解 LinguaX 所需的 macOS 權限與原因：輔助使用（含 macOS 27.3 系統與 App 保護覆寫）、輸入監控與選用自動化。"
image: /img/linguax-permissions.png
keywords:
  - LinguaX 權限
  - Mac 滑鼠輔助使用權限
  - Mac 輸入監控權限
  - macOS 27.3 系統與 App 保護覆寫
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# macOS 權限

LinguaX 需要**兩項核心 macOS「隱私權與安全性」權限**——**輔助使用（Accessibility）**與**輸入監控（Input Monitoring）**——以及在 AppleScript 或瀏覽器文字存取與其他 App 互動時依需求跳出的**自動化（Automation）**提示。LinguaX **永遠不需要**「完整磁碟取用權限」。

## 權限對照表

| 權限 | 啟用的能力 | 必要模組 |
| --- | --- | --- |
| **Accessibility（輔助使用）***（macOS 27.3+：**System & App Protection Override**）* | 滑鼠事件攔截、平滑捲動、Pointer Speed、模擬鍵盤快捷鍵、讀取使用中瀏覽器分頁網址，以及為 AIx 讀取選取文字 | **Mouse**、**Keyboard 輸出**、**Input Sources Web Rules**、**AIx 選取選單** |
| **Input Monitoring（輸入監控）** | HID 裝置管理與擷取滑鼠按鍵／全域鍵盤快捷鍵 | **Mouse** 按鍵與 HID++ 擷取、**Keyboard** 快捷鍵 |
| **Automation（自動化）***（選用，依目標 App 個別授權）* | 透過 AppleScript 控制 Finder／System Events，或為 AIx／Web Rules 讀取瀏覽器文字 | 僅在你執行需要該權限的腳本或瀏覽器功能時由 macOS 彈出 |
| **完整磁碟取用權限（Full Disk Access）** | **不使用** | 絕不需要——排錯時請勿授予 |

:::note App 層級輸入法切換不需要輔助使用權限
**Input Sources → App Rules** 不需要輔助使用權限即可運作。只有 **Web Rules**（讀取目前瀏覽器分頁網址）、Mouse 功能、Keyboard 動作與 AIx 選取讀取才需要輔助使用權限。
:::

## 如何檢查與授予權限

1. 開啟 LinguaX 並前往 **General → Permissions**。
2. 點按 **Accessibility** 與 **Input Monitoring** 旁的 **Open Settings**，直接跳轉至對應的 macOS 系統設定面板。
3. 在各個面板中開啟 **LinguaX** 後回到 LinguaX——兩張卡片會自動更新為 **Granted**。
4. 若剛啟用的權限仍顯示 **Required**，請結束並重新開啟 LinguaX。

<ThemedImage
  alt={"LinguaX General → Permissions 畫面顯示 Accessibility 與 Input Monitoring 皆為 Granted，並附 Open Settings 按鈕"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## macOS 27.3 及更新版本 {#macos-27-3}

macOS 27.3 將原本的 **Device Control and Data Access** 拆分為 **System & App Protection Override**（系統與 App 保護覆寫）與 **Accessibility**（輔助使用）。新的 **Accessibility** 清單僅保留給螢幕閱讀器等輔助技術使用，因此 LinguaX 不會出現在其中。在 macOS 27.3 上，LinguaX 所需的 **Accessibility** 權限改由 **System & App Protection Override** 授予。詳見 Apple 的 [macOS 27.3 發行說明](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes)。

升級到 macOS 27.3 之前已授予的權限會繼續生效——若 LinguaX 運作正常，維持現狀即可。全新安裝或缺少授權時請依以下步驟操作：

1. 開啟「**System Settings → Privacy & Security → System & App Protection Override**」。
2. 向下捲動，點按 **+**，並選取 `/Applications/LinguaX.app`（macOS 已不再為此面板自動顯示請求提示，也無法將 App 直接拖入清單）。
3. 選擇 **Override System Protections**——**不要**選 **Choose Apps**——並輸入密碼確認。
4. 回到 LinguaX，權限狀態會自動更新；若功能仍無反應，請結束並重新開啟 LinguaX。

若先前加入時誤選了 **Choose Apps**，請點按 LinguaX 旁的 **ⓘ**，並開啟 **Control Your Entire Mac and All Apps**。

**為什麼必須授予完整覆寫：**滑鼠手勢、按鍵映射、平滑捲動與全域快捷鍵必須在任何前景 App 下攔截系統層級事件。僅限 **Choose Apps** 的授權會讓 macOS 阻止這些系統層級事件送達，即使 LinguaX 出現在清單中依然無法運作。

其他 macOS 27.3 注意事項：
- LinguaX 使用 System & App Protection Override 時，選單列出現指示器或即時動態（Live Activity）屬於 macOS 正常行為。若希望減少干擾，可在 **System & App Protection Override** 中點按 LinguaX 旁的 **ⓘ** 關閉即時動態開關（關閉後仍會保留較低調的選單列圖示）。
- **Input Monitoring** 仍是「隱私權與安全性」中的獨立權限。
- Apple 已在 macOS 27.3 正式版（26C62）中修復了早期測試版與 **Safari 及其他 WebKit App** 互動異常的問題。若仍停留在早期 27.3 測試版且只有 Safari 的 Web Rules 異常，請更新至 macOS 27.3 正式版。
- 完整背景說明請參閱我們的 [macOS 27.3 權限部落格文章](/blog/macos-27-3-permissions-linguax)。

## 依症狀對照權限決策樹

```mermaid
flowchart TD
    S(["哪一項功能停止運作？"]) --> AS["App 層級輸入法切換"]
    S --> DS["Web Rules / 瀏覽器網域"]
    S --> MS["滑鼠捲動／按鍵／快捷鍵"]
    S --> AX["AIx 選取選單"]
    S --> SC["AppleScript 動作"]
    AS --> OK1["不需額外權限——<br/>檢查 App Rule 與 Automatic Switching"]
    DS --> N2{"已授予 Accessibility /<br/>Protection Override？"}
    N2 -- 否 --> R1["授予輔助使用權限並重啟"]
    N2 -- 是 --> OK2["檢查瀏覽器支援<br/>Firefox 不受支援"]
    MS --> N3{"Accessibility 與<br/>Input Monitoring 皆已授予？"}
    N3 -- 缺少一項 --> R2["兩項皆授予，結束並重開"]
    N3 -- 皆已授予 --> OK3["檢查 Test Gestures 與<br/>與其他工具的衝突"]
    AX --> N5{"Accessibility + AIx<br/>傳輸同意與選單皆已啟用？"}
    N5 -- 否 --> R5["於 AIx → Overview 與 Service 啟用"]
    N5 -- 是 --> OK5["檢查排除清單與瀏覽器存取"]
    SC --> N4{"已允許針對目標 App 的<br/>Automation 提示？"}
    N4 -- 否 --> R3["於 Privacy & Security → Automation 允許"]
    N4 -- 是 --> OK4["在工序指令編寫程式測試腳本"]
```

## macOS 更新後的權限恢復流程

如果在升級 macOS 後，系統設定裡看起來仍處於開啟狀態但 LinguaX 無反應（常見的 macOS TCC 快取異常）：

1. 完全結束 LinguaX。
2. 在「**System Settings → Privacy & Security**」中，分別進入 **Input Monitoring** 與 **Accessibility**（macOS 27.3+ 為 **System & App Protection Override**），選取 **LinguaX** 並點按 **−** 移除舊條目，再點按 **+** 重新加入 `/Applications/LinguaX.app`。
3. 重新開啟 LinguaX，並在 **General → Permissions** 確認兩張卡片均顯示 **Granted**。

## 相關文件

- [首次啟動](/docs/getting-started/first-run)
- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
- [與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)
- [記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)
