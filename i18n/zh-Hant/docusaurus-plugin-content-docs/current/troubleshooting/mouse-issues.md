---
title: "滑鼠問題排解"
description: "依症狀排解 LinguaX 滑鼠問題：捲動卡頓、側鍵無反應、手勢、Pointer Speed 與 Logitech DPI、滾輪傾斜及睡眠喚醒恢復。"
keywords:
  - Mac 滑鼠側鍵沒反應
  - Mac 平滑捲動失效
  - Mac 滑鼠無法辨識
  - Mac Logitech DPI 沒反應
---

# 滑鼠問題排解

本頁依症狀整理常見滑鼠問題，請依照**症狀 → 檢查 → 解決方式**的順序逐步排除。

如果問題是在安裝 LinguaX 或升級 macOS 之後立刻發生，請先查看[macOS 權限](/docs/troubleshooting/permissions-on-macos)與[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)。

```mermaid
flowchart TD
    S(["滑鼠異常症狀"]) --> T{"問題類別？"}
    T --> SC["捲動卡頓／失效"]
    T --> SB["側鍵無反應"]
    T --> G["手勢／Modifier Hold"]
    T --> DP["Pointer Speed / DPI"]
    T --> DR["裝置無法辨識"]
    SC --> SC1{"是否按住修飾鍵？<br/>⌘ ⌥ ⌃ ⇧ Fn"}
    SC1 -- 是 --> SCF["正常設計——放開修飾鍵即可"]
    SC1 -- 否 --> SC2["檢查 APP SCOPE Smooth Scroll 開關<br/>並結束其他捲動工具"]
    SB --> SB1["檢查 Test Gestures 與 APP SCOPE<br/>+ 權限／工具衝突"]
    G --> G1["檢查 0.5 秒長按／拖曳門檻<br/>與 Modifier Hold 獨佔特性"]
    DP --> DP1["區分 Pointer Speed 與 HID++ DPI<br/>確認目前選取的裝置"]
    DR --> DR1["核對 23 款清單與通用 HID<br/>重新連線或重新綁定"]
```

## 1. 捲動不平滑或停止生效

**檢查項目：**
- **Mouse → Pointer & Scroll** 中的 **SMOOTH SCROLL → Enabled** 已開啟，且目前前景 App 在 **APP SCOPE** 中未單獨關閉 Smooth Scroll。
- **General → Permissions** 中的 **Accessibility** 與 **Input Monitoring** 皆為 **Granted**（macOS 27.3+ 請確認已選擇 **Override System Protections**，而非 **Choose Apps**）。
- 你使用的是**滑鼠滾輪**——Apple 觸控式軌跡板的捲動事件刻意保持原樣放行。
- 未按住任一修飾鍵（`⌘`、`⌥`、`⌃`、`⇧` 或 `Fn`；按住修飾鍵時會依設計暫停平滑以保持縮放精準）。
- 沒有其他競爭捲動事件的工具（Mos、LinearMouse、Mac Mouse Fix、BetterMouse、Logi Options+）在背景執行。

**解決方式：**
1. 將 **SMOOTH SCROLL → Enabled** 關閉再重新開啟一次。
2. 在 Finder 或 Safari 等一般 App 測試，以排除 **APP SCOPE** 個別覆寫的影響。
3. 若平滑捲動是在睡眠喚醒後失效，請結束並重新開啟 LinguaX 一次以重新建立事件攔截。

## 2. 側鍵或拇指鍵沒有反應

**檢查項目：**
- 該按鍵槽位在 **Mouse** 中已指派動作（請同時檢查 **Global** 與目前 App 的 **APP SCOPE**）。
- 右上角 **Pause** 膠囊開關未處於暫停狀態。
- 沒有其他滑鼠工具正在搶佔同一按鍵——點按 **Test Gestures** 下方的 **Buttons or scrolling not working?** 檢視衝突說明。

**解決方式：**
1. 開啟 **Mouse → Test Gestures** 並按下實體按鍵，確認 LinguaX 是否收到任何事件。
2. 若 **Test Gestures** 完全沒有反應，請撤銷競爭工具（如 Logi Options+ 或 Mac Mouse Fix）的輸入監控權限，並再次確認 **General → Permissions**。
3. 若為 **Thumb（`T`）**槽位，請確認滑鼠已透過 Logitech HID++ 路徑辨識——拇指鍵長按需要可辨識的 Logitech HID++ 型號。

## 3. 手勢、Modifier Hold 或側鍵捲動行為異常

**檢查項目：**
- **Long Press** 需要靜止按住 **0.5 秒**；過早移動滑鼠會改觸發 **Directional Drag**。
- **Modifier Hold** 會獨佔該按鍵（儲存時會取代該槽位的其他手勢），並支援 **Fn** 與**左／右 Command、Control、Shift、Option**（不支援字母鍵或空白鍵）。
- **滾輪傾斜／拇指滾輪（`WL` / `WR`）**僅支援 **Click**。未映射時，按住傾斜滾輪會持續平滑捲動。
- **Trackpad Zoom / 側鍵捲動：**需同時按住已映射的滑鼠按鍵**並**轉動滾輪。

**解決方式：**
1. 在 **Mouse → Test Gestures** 中測試精確的按壓時長與拖曳方向。
2. 方向拖曳時觀察螢幕上的模式指示器，若觸發太早或太晚，可在 **Release / Threshold / Interval** 之間切換。
3. 確認目前 App 沒有 **APP SCOPE** 覆寫取代了全域手勢。

## 4. Pointer Speed 或硬體 DPI 手感異常或跳回原值

**檢查項目：**
- **Pointer Speed**（`0.1`–`5.0`）與 **Logitech 硬體 DPI** 是 **Mouse → Pointer & Scroll → DEVICE** 下的兩條獨立滑桿，兩者皆依裝置儲存。
- 兩支完全相同型號的滑鼠（相同的 VID:PID）會共用同一份設定。
- 硬體 **DPI** 僅支援相容的 Logitech HID++ 滑鼠（藍牙、Bolt／Unifying／LIGHTSPEED 接收器，以及 G502 HERO 等有線 Logitech G 系列）。

**解決方式：**
1. 拖曳滑桿前，先確認 **Mouse** 中已選取目標滑鼠。
2. 相容 Logitech 滑鼠建議先調整 **DPI**，再微調 **Pointer Speed**。
3. 點按 **ACTIONS** 下的 **Reset Defaults**，可將相容 Logitech 滑鼠恢復為硬體預設 DPI 與預設 Pointer Speed（`1.0`）。

## 5. 裝置未被辨識或缺少額外槽位

**檢查項目：**
- 請在 [Mac 滑鼠相容性資料庫](/tools/mouse-compatibility) 確認你的滑鼠是否位於 **23 款增強辨識清單**中。未列清單的滑鼠（含 **MX Ergo**、**G Pro X Superlight / Superlight 2** 與 **G102 LIGHTSYNC**）走**通用 HID**（提供平滑捲動、Pointer Speed 與單擊層級標準按鍵，不含型號專屬額外槽位）。
- **Apple Magic Mouse 2** 有 0 個可設定槽位，刻意隱藏於裝置清單中。
- **Logitech M850 L：**僅支援一般版（PID `0xB049`，含 `M`、`S1`、`S2` 與 `T`＝頂部按鍵）；商用版不在清單內。

**解決方式：**
1. 藍牙滑鼠請先點按一次喚醒，並等待幾秒讓 HID++ 偵測完成。
2. 若裝置清單未更新，請拔除並重新插上 USB 接收器或有線滑鼠。
3. 若 Logitech 滑鼠需要重新配對 Bolt 或 Unifying 接收器，可使用我們的[瀏覽器內配對工具](/tools/pair-logitech-receiver)。

## 6. 睡眠喚醒後映射失效

1. Mac 喚醒後請等待 2–3 秒讓藍牙滑鼠重新連線（LinguaX 在顯示器睡眠期間會暫停藍牙檢查以節省電力，喚醒後會自動重連）。
2. 若按鍵仍無回應，請結束並重新開啟 LinguaX，並確認 **General → Permissions** 狀態。

## 仍未解決？

請開啟 **General → Support → Diagnostics Center**，保持面板開啟並重現問題，點按 **Export Diagnostics**，將診斷包連同你的滑鼠型號與連線方式（藍牙 / Bolt / Unifying / LIGHTSPEED / 有線 USB）寄至 **[hello@linguax.app](mailto:hello@linguax.app)**。詳見[記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)。

## 相關文件

- [macOS 權限](/docs/troubleshooting/permissions-on-macos)
- [與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)
- [裝置相容性](/docs/mouse-plus/device-compatibility)
- [記錄與診斷](/docs/troubleshooting/logs-and-diagnostics)
