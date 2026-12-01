---
title: "按鍵與側鍵映射"
description: "將滑鼠側鍵、拇指鍵、滾輪傾斜與 Logitech 額外按鍵映射到 macOS 系統動作、快捷鍵、Apple 捷徑、SmartShift 或 Modifier Hold。"
image: /img/linguax-mouse-settings.png
keywords:
  - macOS 滑鼠按鍵映射
  - Mac 映射側鍵
  - Mac MX Master 拇指鍵
  - 滑鼠 Modifier Hold 按住說話
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 按鍵與側鍵映射

macOS 預設幾乎不會善用額外的滑鼠按鍵。在 LinguaX 的 **Mouse** 工作區中，只要點按滑鼠示意圖上任何醒目顯示的按鍵槽位，就能把側鍵、中鍵、拇指鍵、滾輪傾斜與型號專屬按鍵綁定到實用的 macOS 工作流程。

## 具名按鍵槽位

LinguaX 採用一致的槽位名稱，而非因硬體與驅動而異的原始按鍵編號。為了避免誤設造成無法操作，主要的**左鍵**與**右鍵**刻意設為不可設定。

| 槽位 | 實體按鍵 | 支援範圍 | 支援手勢 |
| --- | --- | --- | --- |
| `M` | 中鍵（滾輪點按） | 所有滑鼠 | 完整手勢組合 |
| `S1` – `S4` | 側鍵（上一頁／下一頁／額外側鍵） | 具備側鍵的滑鼠 | 完整手勢組合 |
| `T` | 拇指鍵（MX Master）或頂部 DPI／指標速度鍵（Logi Lift、M850 L） | 可辨識的 Logitech 型號 | 完整手勢組合（拇指鍵長按需 Logitech HID++） |
| `SM` | 滾輪後方的滾輪模式鍵 | MX Master 與 MX Anywhere 型號 | 完整手勢組合 |
| `WL` / `WR` | 水平拇指滾輪（MX Master 3/3S/4）或滾輪左右傾斜（M720、G502 等） | 支援的 Logitech 型號 | **僅支援 Click**（未映射時按住滾輪傾斜可持續捲動） |
| `AR` | Actions Ring 按鍵 | MX Master 4 | 完整手勢組合 |
| `G7` / `G8` / `G9` | 額外 G 鍵 | G502 X / HERO / Proteus Spectrum | 完整手勢組合 |
| `Extra 1` – `Extra 5` | 其他廠商額外按鍵 | 支援的多按鍵型號 | 依型號而定 |

請至 [Mac 滑鼠相容性資料庫](/tools/mouse-compatibility) 查詢你所使用的滑鼠型號細節。

## 可用動作分類

在左欄選取按鍵槽位、在中欄點選任一手勢列，再於右側選擇動作：

- **System Features 與 Apps & Windows**——Mission Control、Launchpad、顯示桌面、控制／通知中心、深色模式、鎖定螢幕、幕前調度、視窗操作，以及 **Open Application**（開啟或切換 App）。
- **Document Editing 與 Finder Actions**——複製／貼上／還原指令、Finder 導覽、**Empty Trash**（清空垃圾桶）與常用檔案操作。
- **Screenshot & Recording**——原生 macOS 截圖動作，包含直接複製到剪貼簿的截圖選項。
- **Tabs & Navigation**——上一頁、下一頁、分頁切換與頁面導覽。
- **Gestures & Scrolling**——流暢的 **Switch Space Left / Right**（採用 macOS 原生觸控板手勢切換轉場）、**Trackpad Zoom**（按住映射鍵並轉動滾輪縮放），以及 **Scroll Left / Scroll Right**。
- **Developer**——**Inspect Element**、**Hard Refresh**、**Copy File Path** 與 **Open Terminal Here**。
- **Media Control**——播放／暫停、下一首／上一首、音量調高／調低與靜音。
- **Automation**——執行任何在 macOS「捷徑」中建立的 **Apple Shortcut**。
- **Toggle Scroll Wheel Mode**——在相容的 Logitech 滑鼠上一鍵切換段落模式與無段自由捲動（SmartShift）。
- **Keyboard Shortcut**——錄製任意按鍵組合，包含 `Fn` 組合鍵（如 `Fn + Space`）、獨立 **Delete（`⌫`）／Forward Delete（`⌦`）**、已被系統佔用的組合鍵，以及**區分左／右**的 Command、Option、Control 與 Shift 鍵。點按 `×` 即可清除錄製內容。
- **Modifier Hold** *（獨立手勢列）*——在你按住滑鼠按鍵的整段期間內，持續按住 `Fn (Globe)` 或任意**左／右** `Command`、`Control`、`Shift`、`Option` 鍵。

```mermaid
flowchart TD
    P["選取按鍵槽位與手勢"] --> A{"動作分類"}
    A --> SYS["System / Apps & Windows /<br/>Finder / Screenshot / Developer"]
    A --> NAV["Tabs & Navigation /<br/>Gestures & Scrolling / SmartShift"]
    A --> MED["Media Control 與<br/>Apple 捷徑"]
    A --> KS["Keyboard Shortcut<br/>含 Fn、Delete、左右修飾鍵"]
    A --> MH["Modifier Hold 列<br/>Fn 或左／右 ⌘ ⌥ ⌃ ⇧"]
    MH -. 按住與放開 .-> PTT["按住說話與單手修飾鍵工作流"]
```

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 MX Master 3S 按鍵槽位、Side 2 手勢，以及展開的動作選單，包含 System Features、Apps & Windows、Gestures & Scrolling、Developer、Media Control、Automation、Toggle Scroll Wheel Mode 與 Keyboard Shortcut"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

:::note AppleScript 與切換輸入法在哪裡設定？
- **Custom Script（AppleScript）**是在 **Keyboard** 工作區中設定——詳見[AppleScript 與 Apple 捷徑](/docs/keyboard/applescript-and-shortcuts)。
- **直達輸入法切換**是在 **Input Sources → Shortcuts** 中設定——詳見[App 與網站規則](/docs/input-source/app-and-website-rules)。
:::

## Modifier Hold（按住說話與修飾鍵工作流）

在按鍵上選擇 **Modifier Hold** 後，按下該鍵的瞬間即會送出指定的修飾鍵狀態，放開時立刻解除：

- **語音輸入／按住說話：**macOS 聽寫或 Typeless 請選 **Fn**；若你的語音工具使用特定單一修飾鍵（例如 **Right Option**），也可選擇對應的左右修飾鍵。詳見[Mac 按住說話語音輸入](/docs/push-to-talk/push-to-talk-voice-typing-mac)。
- **單手快捷鍵：**將 **Left Command** 或 **Left Shift** 綁到側鍵，就能單手 `⌘` 點按連結或 `⇧` 選取多個項目。
- **單鍵獨佔：**儲存 Modifier Hold 會取代同一顆按鍵上的其他手勢，以確保按下與放開零延遲。

## 使用 Test Gestures 驗證

編輯映射後，請點按 **Mouse** 工作區左欄的 **Test Gestures**，確認按鍵觸發符合預期。如果按鍵沒有反應，請點按其下方的 **Buttons or scrolling not working?** 或查閱[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)。

## 相關文件

- [手勢映射](/docs/mouse-plus/fundamentals/gesture-mapping)
- [如何在 macOS 映射滑鼠側鍵](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [快捷鍵與熱鍵](/docs/concepts/shortcut-and-hotkeys)
