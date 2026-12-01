---
title: "個別 App 覆寫"
description: "在 LinguaX 設定個別 App 的 Smooth Scroll 開關與滑鼠按鍵手勢，並掌握全域、個別裝置與個別 App 作用範圍對照表。"
image: /img/linguax-mouse-settings.png
keywords:
  - Mac 個別 App 滑鼠設定
  - macOS App 專屬滑鼠映射
  - Mac 個別 App 平滑捲動
  - 依應用程式設定滑鼠規則
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 個別 App 覆寫

單一套滑鼠設定很難滿足所有 App。在 Safari 裡滑順舒服的平滑捲動，在 Xcode 或 3D 檢視區裡可能顯得不夠俐落；在瀏覽器裡作為上一頁／下一頁的側鍵，在 Figma 裡改成「縮放至全覽」與「切換介面」往往更順手。

**個別 App 覆寫（App-Scoped Overrides）**讓你保留一套簡潔的 **Global** 基準設定，只針對需要不同行為的特定 App 進行覆寫。

## 作用範圍對照表：Global vs 個別裝置 vs 個別 App

了解每一項設定所屬的作用層級，就能精準調校不踩坑：

| 設定項目 | 全域（Global） | 依裝置（Per-Device） | 個別 App（`APP SCOPE`） |
| --- | :---: | :---: | :---: |
| **Smooth Scroll 開關** | 預設 | — | **支援（可依 App 覆寫）** |
| **按鍵與手勢映射**（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、四方向 `Drag`） | 預設 | — | **支援（可依 App 覆寫）** |
| **Smooth Scroll 三參數滑桿**（`Min Step`、`Speed Gain`、`Duration`） | **僅全域** | — | — |
| **Reverse Vertical / Reverse Horizontal** | **僅全域** | — | — |
| **Pointer Speed** | — | **依裝置** | — |
| **Logitech 硬體 DPI** | — | **依裝置** | — |

```mermaid
flowchart TD
    E["觸發滑鼠事件"] --> F["偵測目前前景 App 的 Bundle ID"]
    F --> M{"此 App 是否有<br/>個別 App 覆寫？"}
    M -- 是 --> AS["套用該 App 的 Smooth Scroll 開關<br/>與／或該 App 的按鍵手勢"]
    M -- 否 --> G["套用 Global 基準設定"]
    AS --> D["送出事件給 App"]
    G --> D
```

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示位於按鍵手勢清單上方的 APP SCOPE 列，包含 Global 與個別 App 圖示"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## 如何新增個別 App 覆寫

1. 在左側欄開啟 **Mouse**，並於滑鼠示意圖上選取要調整的按鍵槽位。
2. 在中欄 **APP SCOPE** 下方，點按想要自訂的 App 圖示（執行中的 App 會隨著啟動與關閉自動出現）。
3. 設定以下任一或兩項：
   - **Smooth Scroll 開關：**在右欄切換 **SMOOTH SCROLL → Enabled**，僅針對該 App 關閉或開啟平滑捲動。
   - **手勢：**編輯該 App 對應的任意手勢列（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、`Drag Up/Down/Left/Right`）。
4. 其他所有 App 保持不動——它們會繼續繼承你的 **Global** 設定。

## 高價值覆寫範例

| 目標 App | 建議覆寫 | 原因 |
| --- | --- | --- |
| **Xcode / VS Code / 終端機** | Smooth Scroll **關閉**；`S2 · Long Press` → **Open Terminal Here** | 寫程式保持俐落逐行捲動，同時讓瀏覽器維持絲滑手感 |
| **Figma / Illustrator** | `S1 · Click` → `⇧1`（縮放至全覽）；`S2 · Click` → `⌘\`（切換介面） | 將瀏覽器上下頁改為畫布原生控制 |
| **遠端桌面／遊戲**（Parsec、Moonlight、Steam） | Smooth Scroll **關閉**；清除自訂側鍵覆寫 | 讓原始滾輪刻度與側鍵訊號直接穿透傳遞 |

建議讓覆寫維持少而精——在穩固的 Global 基準之上建立兩三個明確的覆寫，遠比維護幾十條互相牽制的規則容易記憶。

## 相關文件

- [規則與優先順序](/docs/concepts/rules-and-priority)
- [平滑捲動](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [手勢映射](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse 概覽](/docs/mouse-plus/overview)
