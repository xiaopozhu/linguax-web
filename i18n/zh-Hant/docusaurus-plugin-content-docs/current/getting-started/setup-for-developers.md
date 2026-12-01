---
title: "開發者設定指南"
description: "LinguaX 開發者實用設定：平滑捲動與個別 App 覆寫、桌面空間與終端機滑鼠動作、程式碼輸入法規則與 AIx。"
keywords:
  - Mac 滑鼠 開發者設定
  - Mac IDE 輸入法自動切換
  - 開發者滑鼠映射 Mac
  - macOS 寫程式滑鼠快捷鍵
---

# 開發者設定指南

開發者每天都會在 IDE、終端機、滿是文件與 PR 的瀏覽器，以及團隊通訊軟體之間頻繁切換。這份設定藍圖會幫你配置 LinguaX，讓視窗導覽維持可預期、程式碼編輯器保留俐落捲動手感，而且切進終端機時鍵盤絕不會卡在錯誤的輸入法。

## 建議設定藍圖一覽

```mermaid
flowchart TD
    S(["開發者工作流"]) --> M["1. Mouse：全域平滑捲動 + IDE／終端機個別關閉<br/>+ 側鍵切換桌面空間、上下頁、複製檔案路徑"]
    M --> K["2. Keyboard：貼上預設文字 & AppleScript 範本<br/>Copy Current Path / Clear Pasteboard"]
    K --> I["3. Input Sources：IDE 與終端機鎖定英文<br/>+ 瀏覽器網域規則（文件 / GitHub / 聊天）"]
    I --> A["4. 選用 AIx：翻譯技術文件 & 潤飾 PR Review"]
```

## 1. 為程式碼、Diff 與桌面空間設定 Mouse

在左側欄開啟 **Mouse**：

1. **捲動手感：**在 **Pointer & Scroll → SMOOTH SCROLL** 開啟 **Smooth Scroll**，讓瀏覽器與技術文件閱讀更順眼。如果你在 IDE 或終端機偏好俐落的逐行捲動，可在 **APP SCOPE** 選取該 App 並單獨關閉其 Smooth Scroll，其餘 App 仍維持全域平滑捲動。
2. **Pointer Speed 與硬體 DPI：**在 **Pointer & Scroll → DEVICE** 調整 **Pointer Speed**（依滑鼠獨立儲存）。相容的 Logitech 滑鼠（包含 G502 HERO 等有線 Logitech G 系列）下方會顯示獨立的 **DPI** 滑桿，可直接配合螢幕解析度調整。
3. **側鍵與手勢配置：**先從一套精簡、一個下午就能記住的高頻配置開始：

| 槽位與手勢 | 建議動作 | 帶來的效益 |
| --- | --- | --- |
| `S1 · Click` / `S2 · Click` | **Back** / **Forward** | 在瀏覽器文件、GitHub PR 與 IDE 定義跳轉紀錄之間快速往返 |
| `S2 · Long Press`（0.5 秒） | **Developer → Copy File Path** 或 **Open Terminal Here** | 內建開發者預設動作，無須撰寫任何腳本 |
| `T · Drag Left / Right`（或 `S1 · Drag`） | **Switch Space Left / Right** | 在 IDE、終端機與瀏覽器所在的 macOS 桌面空間之間流暢切換 |
| `T · Click`（或 `M · Click`） | **Mission Control** | 跨多螢幕即時一覽所有視窗 |
| `WL / WR`（或拇指滾輪） | 水平捲動（未映射預設行為）或 **Scroll Left / Right** | 輕鬆橫向瀏覽寬版程式碼 Diff、Log 與試算表 |
| `S1 · Modifier Hold`（選用） | **Fn**（語音聽寫）或 **Left Command** | 按住說話輸入 Commit 說明／AI 提示詞，或單手 `⌘` 點按 |

離開 Mouse 頁面之前，記得用左欄的 **Test Gestures** 逐一確認綁定。

## 2. 加入兩項高價值 Keyboard 自動化

開啟 **Keyboard**，點按 **+ Add** 設定跨專案常用的重複任務：

- **Paste Preset Text：**為常用片段綁定快捷鍵（測試環境網址、SQL 診斷查詢或常用表頭）。
- **Custom Script（AppleScript）：**在 **Automation** 下啟用內建的 **Copy Current Path** 或 **Clear Pasteboard** 範本（首次執行時請允許 macOS 針對 Finder／System Events 的**自動化**提示）。
- **獨立 Delete（`⌫`）／Forward Delete（`⌦`）：**在自訂精簡型或 65% 鍵盤時，兩者皆可作為觸發鍵或映射輸出。

## 3. 為寫程式鎖定 Input Sources

如果你同時使用英文與其他語言（中文、日文、韓文等），請開啟 **Input Sources**：

1. 在 **Source Settings** 開啟 **Automatic Switching**，並將 **Default Source** 設為 `ABC`（或你慣用的英文鍵盤配置）。
2. 為絕不希望啟用輸入法組字的 App 以及聊天 App 新增 **App Rules**：

| App | 輸入法 | 說明 |
| --- | --- | --- |
| Cursor / VS Code / Xcode / JetBrains IDE | `ABC` | 避免寫程式或 Vim 模式下誤輸入全形符號 |
| Ghostty / Terminal / iTerm2 / Warp | `ABC` | 每次切回終端機時保持 CLI 指令乾淨 |
| WeChat / DingTalk / Slack / Messages | 你的溝通輸入法 | 切過去就能直接回覆，不需手動切換 |

3. 為混用多語言的瀏覽器分頁新增 **Web Rules**（支援 Safari、Chrome、Edge、Brave、Opera 與 Arc——**不支援 Firefox**）：

| 網域 | 輸入法 | 比對行為 |
| --- | --- | --- |
| `github.com` | `ABC` | 精確比對，且子網域（如 `gist.github.com`）會自動回退父網域 |
| `localhost` | `ABC` | 本機開發預覽保持英文輸入 |
| 內部 Wiki / 團隊議題追蹤系統 | 團隊溝通語言 | 自動覆寫瀏覽器預設的 App 規則 |

4. 選用：在 **Input Sources → Shortcuts** 綁定直達輸入法快捷鍵，應付偶爾在同一個分頁中需要雙語輸入的情況。

## 4. 選用：搭配 AIx 處理 PR 與技術文件

如果你常閱讀外語技術文件，或需要撰寫英文 PR 描述與議題回覆，可開啟 **AIx → Actions**，將 **Translate**（目標語言設為 **Automatic**）與 **Polish** 釘選到快捷選單頂部。並在 **AIx → Service** 中排除終端機 App，避免選取 Log 文字時跳出選單。

## 五分鐘驗證清單

1. 捲動長網頁（平滑）與 IDE（若有個別覆寫則保持俐落）。
2. 逐一觸發綁定的側鍵，確認桌面空間切換與上一頁／下一頁運作正常。
3. 在 IDE → 瀏覽器文件分頁 → 團隊聊天 App 之間來回切換，確認輸入法每次都自動跟隨。

## 相關文件

- [個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [快捷鍵與熱鍵](/docs/concepts/shortcut-and-hotkeys)
- [AppleScript 與 Apple 捷徑](/docs/keyboard/applescript-and-shortcuts)
- [App 與網站規則](/docs/input-source/app-and-website-rules)
- [AIx 文字動作](/docs/aix/overview)
