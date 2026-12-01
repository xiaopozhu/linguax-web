---
title: "與其他工具的衝突"
description: "解決 LinguaX 與其他 macOS 滑鼠或輸入法工具的衝突：隔離測試、撤銷輸入監控權限與乾淨移轉。"
keywords:
  - Mac 滑鼠工具衝突
  - LinearMouse LinguaX 衝突
  - Mac Logi Options 衝突
  - Mac Mouse Fix 衝突
---

# 與其他工具的衝突

同時執行兩個會攔截相同 macOS 底層滑鼠或鍵盤事件串流的工具——例如將 **Logi Options+**、**Mos**、**LinearMouse**、**BetterMouse**、**Mac Mouse Fix**、**SteerMouse** 或 **Scroll Reverser** 與 LinguaX 並用——會導致事件攔截互相打架。只要為**每項職責指定單一負責工具**，就能徹底消除衝突。

## 滑鼠工具衝突常見症狀

- 捲動被重複平滑化、卡頓，或方向突然反轉。
- 側鍵或手勢映射觸發兩次，或根本送不到 LinguaX。
- 移動滑鼠後，Pointer Speed 或 DPI 又跳回別的數值。
- 同一顆按鍵在某些 App 有效、在另一些 App 失效，因為另一個工具搶先攔截了事件。

### 快速隔離測試

1. 結束所有其他滑鼠工具（包含選單列輔助程式與背景代理程式）。
2. 只保留 LinguaX 執行。
3. 開啟 **Mouse → Test Gestures**，測試平滑捲動、一顆側鍵與一個手勢。

若行為立刻恢復穩定，即代表另一個工具正在攔截事件串流。

## 解決滑鼠工具衝突（Options+、Mac Mouse Fix 等） {#mouse-utility-conflict}

可依需求選擇方案 A（快速且可還原）或方案 B（長期最乾淨）：

### 方案 A——撤銷另一個工具的輸入監控權限（可還原）

1. 開啟「**System Settings → Privacy & Security → Input Monitoring**」（並一併檢查 **Accessibility**——[macOS 27.3+](/docs/troubleshooting/permissions-on-macos#macos-27-3) 則為 **System & App Protection Override**）。

   <img src="/img/macos-privacy-input-monitoring-panel.jpg" alt="macOS 隱私權與安全性中的輸入監控與輔助使用面板" width="80%" />

2. 將產生衝突的工具切換為 **OFF**，並保持 **LinguaX 為 ON**。

   <img src="/img/revoke-conflict-tool-input-monitoring.jpg" alt="關閉衝突工具的輸入監控權限" width="80%" />

3. **驗證：**開啟 **Mouse → Test Gestures**（或 **General → Support → Diagnostics Center → Realtime Events**，詳見[記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)），按下側鍵確認事件直接送入 LinguaX。

**實用小知識：**已寫入滑鼠韌體的硬體設定（例如鍵盤背光或接收器配對）不會因為 Options+ 失去輸入監控權限而消失。至於相容 Logitech 滑鼠的 **Pointer Speed**、**硬體 DPI** 與 **SmartShift** 滾輪模式，LinguaX 已提供原生控制——詳見[指標速度與硬體 DPI](/docs/mouse-plus/fundamentals/pointer-speed)。

### 方案 B——解除安裝另一個工具（乾淨環境）

如果不再需要另一個工具的其餘功能，解除安裝可避免背景代理程式在未來 macOS 更新後自行復活：

- **Logi Options+：**執行 Logitech 內建解除安裝程式，並清理 `~/Library/LaunchAgents/com.logi.optionsplus.*` 中的殘留項目。完整步驟請參閱[不使用 Logi Options+ 設定 MX Master 3S](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options#2-quit-and-uninstall-options)。
- **Mac Mouse Fix：**從 Mac Mouse Fix 選單選擇 **Uninstall**。
- **其他工具：**結束 App、從登入項目移除，並移至垃圾桶。

### 應該選哪一個方案？

- **撤銷權限（方案 A）：**你仍需要保留 Logi Options+ 來使用 **Logitech Flow**、鍵盤背光或廠商韌體更新。
- **解除安裝（方案 B）：**LinguaX 已涵蓋你所需的捲動、按鍵／手勢映射、Pointer Speed、硬體 DPI 與 SmartShift，你只想維持單一乾淨的原生工具。

## 輸入法切換工具衝突

將其他自動輸入法切換工具（例如 Input Source Pro 或 Karabiner 的輸入法規則）與 LinguaX **Input Sources** 同時執行，可能導致切換視窗後輸入法來回跳動：

1. 結束另一個工具，或關閉其中的自動切換功能。
2. 只由單一工具負責自動輸入法切換。
3. 測試一條 App Rule 與一條 Web Rule，確認切換過程平順穩定。

## 恢復步驟順序

```mermaid
flowchart TD
    S(["重複觸發或互相干擾"]) --> Q["結束其他滑鼠與輸入法工具"]
    Q --> B["單獨驗證 LinguaX<br/>Test Gestures + 一條規則"]
    B --> R{"單獨運作是否穩定？"}
    R -- 否 --> LG["開啟 General → Support →<br/>Diagnostics Center 並匯出診斷記錄"]
    R -- 是 --> E["逐一重新啟用其他工具"]
    E --> C{"衝突是否再次出現？"}
    C -- 否 --> D["完成——穩定共存"]
    C -- 是 --> N["撤銷該工具的輸入監控權限<br/>或僅停用重疊功能"]
    N --> E
```

## 相關文件

- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
- [常見問題排解](/docs/troubleshooting/common-issues)
- [macOS 權限](/docs/troubleshooting/permissions-on-macos)
- [記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)
