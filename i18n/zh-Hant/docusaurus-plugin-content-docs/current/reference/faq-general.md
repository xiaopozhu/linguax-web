---
title: "一般常見問題"
description: "LinguaX 常見問題：滑鼠相容性、鍵盤自動化、輸入法切換、AIx 文字動作、隱私邊界、30 天試用與 $9.9 永久授權。"
keywords:
  - LinguaX 常見問題
  - LinguaX FAQ
  - LinguaX 協助
  - LinguaX 價格常見問題
---

# 一般常見問題

## LinguaX 是什麼？

LinguaX 是一款約 10 MB 的原生 macOS 工具，在單一 App 內提供四項獨立能力：

- **Mouse**——平滑捲動、側鍵與方向拖曳手勢映射、Modifier Hold（按住說話）、個別 App 覆寫、依裝置儲存的 Pointer Speed，以及原生 Logitech HID++ 硬體 DPI／SmartShift 控制。
- **Keyboard**——全域快捷鍵、9 顆 Logitech HID 消費性按鍵、預設文字貼上、本機 AppleScript（3 個內建範本）與 Apple 捷徑。
- **Input Sources**——依 App 與網站網域自動切換輸入法，以及直達輸入法快捷鍵。
- **AIx**——使用 **LinguaX AI** 或 **Your API**，對選取文字執行專注的文字動作（Polish、Proofread、Simplify、Expand、Translate、Summarize 與自訂提示詞）。

四個模組在底層完全解耦：你可以只用其中一項，或將四項結合使用，彼此互不干擾。

## LinguaX 支援所有滑鼠嗎？

基礎功能——平滑捲動、獨立的垂直／水平捲動方向反轉、依裝置儲存的 Pointer Speed 與單擊層級按鍵映射——適用於**任何 USB 或藍牙滑鼠**，無須安裝驅動程式。此外，LinguaX 內建 **23 款型號**的增強辨識與專屬按鍵配置（主要為 Logitech MX Master、MX Anywhere、M720、M750、M850 L、Lift、POP、G502 與 G305）。詳見[裝置相容性](/docs/mouse-plus/device-compatibility)，或瀏覽 [Mac 滑鼠相容性資料庫](/tools/mouse-compatibility)。

## LinguaX 需要帳號或雲端處理嗎？

不需要帳號，也不收集行為遙測。核心滑鼠、鍵盤與輸入法處理皆在**你的 Mac 本機執行**。下載、Sparkle 更新與授權驗證會使用網路；**iCloud（CloudKit）**設定同步為選用功能；**AIx** 僅在你主動呼叫 AI 動作且已同意所選服務的文字傳輸條款時才會傳送文字。詳見[隱私權與安全性](/docs/reference/privacy-and-security)。

## LinguaX 怎麼計費？是訂閱制嗎？

LinguaX **不是訂閱制**：

- **免費試用：****30 天**解鎖全部核心功能，不需付款也不用註冊帳號。
- **永久授權：****$9.9 一次買斷**，永久涵蓋**最多 3 台 Mac**。最新定價請參閱[定價頁面](/pricing)與[試用與永久授權](/docs/reference/trial-vs-lifetime)。
- **AIx 使用說明：**AIx 需要有效的 LinguaX 授權。託管的 **LinguaX AI** 使用點數（與 $9.9 App 買斷授權分開計費），你也可以切換至 **Your API**，連接自有的 OpenAI 相容介面，不消耗任何 LinguaX 點數。

## 一份授權可以用在幾台裝置？

一份永久授權可同時在**最多 3 台 Mac** 上啟用。更換 Mac 時，只需在 **General → About & License** 取消啟用舊裝置，即可立刻釋出名額——詳見[授權啟用](/docs/reference/license-activation)。

## 為什麼滑鼠按鍵或手勢沒有作用？

最常見的三個原因：
1. 在 **General → Permissions** 缺少 **Accessibility**（macOS 27.3+ 為 **System & App Protection Override → Override System Protections**）或 **Input Monitoring** 權限。
2. 另一個滑鼠工具（Logi Options+、Mac Mouse Fix、BetterMouse、Mos、LinearMouse）正在攔截相同的事件串流——詳見[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)。
3. 特定型號或按鍵槽位的限制（例如 `WL/WR` 僅支援 Click，拇指鍵長按需要 Logitech HID++）。

依症狀逐一排查請參閱[滑鼠問題排解](/docs/troubleshooting/mouse-issues)。

## 為什麼網站輸入法規則沒有觸發？

請檢查以下四項：
- **瀏覽器支援：**Web Rules 支援 **Safari、Chrome、Edge、Brave、Opera 與 Arc**。**Firefox 不支援**網域規則。
- **權限：**App Rules 不需要輔助使用權限，但 Web Rules 需要 **Accessibility**（macOS 27.3+ 為 **System & App Protection Override → Override System Protections**）。
- **網域格式：**只填寫網域（例如 `google.com`），不要包含 `https://` 或路徑。
- **優先順序：**精確主機的 Web Rule 優先於父網域 Web Rule，再優先於 App Rule，最後才是 Default Source。

詳見[App 與網站規則](/docs/input-source/app-and-website-rules)與[macOS 權限](/docs/troubleshooting/permissions-on-macos)。

## 如何聯絡支援或回報 Bug？

請寄信至 **[hello@linguax.app](mailto:hello@linguax.app)**。為了加速排查，建議一併附上從 **General → Support → Diagnostics Center** 匯出的診斷包——詳見[記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)。
