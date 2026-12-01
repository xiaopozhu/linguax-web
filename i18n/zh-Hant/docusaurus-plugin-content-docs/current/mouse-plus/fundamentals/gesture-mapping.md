---
title: "手勢映射"
description: "在 macOS 為滑鼠按鍵綁定單擊、雙擊、0.5 秒長按、四方向拖曳（Release / Threshold / Interval）與 Modifier Hold。"
image: /img/linguax-mouse.png
keywords:
  - Mac 滑鼠手勢映射
  - macOS 滑鼠滑動手勢
  - Mac 滑鼠按鍵長按
  - 滑鼠方向拖曳手勢
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 手勢映射

單一顆滑鼠按鍵最多可驅動七種不同動作，同時依然清晰好記。在 LinguaX 的 **Mouse** 工作區中，每個按鍵槽位都提供 **Button Press** 手勢（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`）以及四個 **Directional Drag** 手勢（`Drag Up`、`Drag Down`、`Drag Left`、`Drag Right`）。

## 單一按鍵上的手勢判定順序

LinguaX 會優先判斷 **Modifier Hold**——若該按鍵已綁定 Modifier Hold，按下瞬間就會零延遲啟用修飾鍵。否則，LinguaX 會精準區分輕點、靜止長按（0.5 秒）與方向移動：

```mermaid
flowchart TD
    P["按下滑鼠按鍵"] --> MH{"此槽位是否綁定<br/>Modifier Hold？"}
    MH -- 是 --> MHF["立即送出修飾鍵<br/>放開按鍵時即時釋放"]
    MH -- 否 --> MV{"按住期間移動超過<br/>拖曳門檻？"}
    MV -- 是 --> DR["Directional Drag<br/>上 / 下 / 左 / 右"]
    MV -- 否 --> HD{"靜止按住 ≥ 0.5 秒？"}
    HD -- 是 --> LP["Long Press 動作"]
    HD -- 否 --> DC{"在雙擊時間內<br/>連續按下兩次？"}
    DC -- 是 --> DCK["Double-Click 動作"]
    DC -- 否 --> CK["Click 動作"]
```

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 Side 2 的 Button Press 手勢（Click、Double-Click、Long Press、Modifier Hold）與 Directional Drag 列"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 手勢類型說明

- **Click**——單次快速按下並放開。
- **Double-Click**——在 macOS 雙擊間隔內連續按兩次。
- **Long Press**——靜止按住 **0.5 秒** 觸發次要動作。在 `Thumb`（`T`）槽位上，Long Press 需要透過可辨識的 Logitech HID++ 連線才能使用。
- **Directional Drag（`Drag Up` / `Drag Down` / `Drag Left` / `Drag Right`）**——按住按鍵並朝四個方向之一移動滑鼠；拖曳時螢幕會顯示模式指示器提示目前狀態。
- **Modifier Hold**——在按住滑鼠按鍵期間持續送出 **Fn（地球）** 或指定的**左／右** `Command`、`Control`、`Shift`、`Option` 鍵。儲存 Modifier Hold 會取代該按鍵上原有的其他手勢，確保按下與放開零延遲。

:::note 滾輪傾斜與拇指滾輪槽位（`WL` / `WR`）
`WL` 與 `WR` 槽位**僅支援 Click**。未映射動作時，按住傾斜滾輪即可朝該方向持續平滑捲動。
:::

## 方向拖曳的三種觸發模式

方向拖曳支援三種觸發模式，讓你依照動作特性選擇最順手的手感：

| 觸發模式 | 動作觸發時機 | 最適合的用途 |
| --- | --- | --- |
| **Release** | 朝某方向拖曳並放開按鍵時觸發一次 | 單次明確動作：**Mission Control**、**Show Desktop**、**Switch Space Left / Right**、**Lock Screen** |
| **Threshold** | 拖曳距離一跨過門檻就立即觸發（不需等到放開） | 需要更爽快即時回饋的快速導覽（切換分頁或桌面空間） |
| **Interval** | 跨過門檻後只要持續按住就會定時重複觸發 | 漸進式微調控制：**音量調高／調低**、連續切換**下一個／上一個分頁**，或分段縮放 |

## 範例：在一顆按鍵上俐落疊加四種手勢

將高頻導覽放在 Click、空間移動放在 Drag，最容易記住也不易誤觸：

| `S2` 上的手勢 | 動作 | 操作直覺 |
| --- | --- | --- |
| `S2 · Click` | **Forward**（或 **Back**） | 日常隨手輕點 |
| `S2 · Long Press`（0.5 秒） | **Copy File Path** 或 **Mission Control** | 刻意停手按住，不移動滑鼠 |
| `S2 · Drag Left` | **Switch Space Left**（Release） | 把桌面往左推 |
| `S2 · Drag Right` | **Switch Space Right**（Release） | 把桌面往右推 |

若你需要零延遲的按住說話或單手 `⌘` 點按，建議把 **Modifier Hold** 留在獨立按鍵上（例如 `S1` 或 `T`）。

## 側鍵捲動與 Trackpad Zoom

- **Trackpad Zoom：**將 **Gestures & Scrolling → Trackpad Zoom** 指派到某顆滑鼠按鍵，之後按住該鍵並轉動滾輪，即可在瀏覽器、PDF 與設計畫布中平滑縮放。
- **側鍵捲動：**在相容的 Logitech 滑鼠（如 **Logi Lift**）上，按住已設定的側鍵同時轉動滾輪，可觸發平滑水平捲動或縮放。

## 使用 Test Gestures 驗證

每當調整多手勢按鍵時，建議點按 **Mouse** 工作區左欄的 **Test Gestures**，先熟悉 0.5 秒長按節奏與拖曳方向，再回到實際 App 中使用。

## 相關文件

- [按鍵與側鍵映射](/docs/mouse-plus/fundamentals/button-mapping)
- [個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Mac 按住說話語音輸入](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
