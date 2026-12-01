---
title: "平滑捲動"
description: "在 macOS 用可調平滑曲線（Min Step、Speed Gain、Duration）取代第三方滑鼠的段落捲動，支援修飾鍵暫停與獨立方向反轉。"
image: /img/linguax-smooth-scroll.jpg
keywords:
  - Mac 平滑捲動
  - 解決 macOS 滑鼠捲動卡頓
  - Mac 滑鼠捲動平滑化
  - Mac 滑鼠反轉捲動方向
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 平滑捲動

多數第三方滑鼠滾輪在 macOS 上送出的是粗糙的段落跳格訊號——畫面會一次跳動好幾行，而不是像觸控式軌跡板那樣流暢滑行。LinguaX 會在 **Mouse → Pointer & Scroll → SMOOTH SCROLL** 中攔截離散的滑鼠滾輪事件，並將其內插為柔和的阻尼曲線。

## 運作流程

平滑處理**僅作用於滑鼠滾輪**。內建與外接 Apple 觸控式軌跡板的連續捲動事件會原封不動放行；此外，按住任一修飾鍵（`⌘`、`⌥`、`⌃`、`⇧` 或 `Fn`）時會暫時略過平滑處理，確保 `⌘ + 捲動` 縮放與修飾鍵快捷操作維持精準。

```mermaid
flowchart TD
    W["滑鼠滾輪刻度"] --> C{"是否按住修飾鍵？<br/>⌘ ⌥ ⌃ ⇧ Fn"}
    C -- 是 --> BP["原始訊號直接放行<br/>縮放與修飾捲動保持俐落"]
    C -- 否 --> S{"目前 App 是否啟用<br/>Smooth Scroll？"}
    S -- 否 --> BP
    S -- 是 --> I["內插阻尼曲線<br/>Min Step · Speed Gain · Duration"]
    I --> APP["App 收到流暢捲動"]
    BP --> APP
```

<ThemedImage
  alt={"LinguaX Pointer & Scroll 面板顯示 Smooth Scroll Enabled 開關、Min Step、Speed Gain、Duration 滑桿，以及 Reverse Vertical / Reverse Horizontal 開關"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## 三項全域手感參數

以下三個全域滑桿會套用到所有啟用平滑捲動的 App：

| 參數 | 範圍 | 預設值 | 控制項目 |
| --- | :---: | :---: | --- |
| **Min Step** | `1.0` – `100.0` | `33.6` | 單一滾輪刻度的最小捲動距離。調低適合精細逐行控制；若單格移動量太小可調高。 |
| **Speed Gain** | `1.0` – `10.0` | `2.70` | 整體捲動倍率。調高可更快瀏覽長文件；調低則更容易精準停住閱讀。 |
| **Duration** | `1.0` – `5.0` | `4.35` | 慣性滑行尾段長度。調高更接近軌跡板輕撥的滑行感；調低則停得更俐落、慣性更少。 |

隨時可點按 **Pointer & Scroll** 底部 **ACTIONS** 下的 **Reset Defaults** 恢復預設值。

### 實用起手預設值

每次只調整一個滑桿，並在主要瀏覽器與編輯器中實際使用幾分鐘再決定下一步：

| 手感風格 | Min Step | Speed Gain | Duration | 適用情境 |
| --- | :---: | :---: | :---: | --- |
| **均衡（預設）** | `33.6` | `2.70` | `4.35` | 日常瀏覽、文件閱讀與混合工作流 |
| **俐落受控（寫程式）** | `24.0` – `30.0` | `2.0` – `2.4` | `2.5` – `3.2` | 不希望滑過頭的程式碼編輯器、終端機與密集表格 |
| **軌跡板滑行（閱讀）** | `35.0` – `45.0` | `2.8` – `3.6` | `4.2` – `4.8` | 長文章、PDF、Slack 討論串與一般有段辦公室滾輪 |

## 反轉捲動方向（僅滑鼠）

在 **Pointer & Scroll → GLOBAL SCROLL** 下提供兩個獨立的全域開關，能只反轉滑鼠捲動方向，完全不影響觸控式軌跡板的 macOS「自然捲動」設定：

- **Reverse Vertical**——全域反轉滑鼠滾輪上下捲動方向。
- **Reverse Horizontal**——獨立反轉左右水平捲動方向（滾輪傾斜與拇指滾輪）。

與 macOS 預設行為的完整比較，請參閱[僅針對滑鼠反轉捲動方向](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)。

## 水平捲動、滾輪傾斜與側鍵捲動

- **拇指滾輪與滾輪傾斜（`WL`/`WR`）：**相容的 Logitech 滑鼠在拇指滾輪與傾斜滾輪上同樣享有平滑水平捲動。當某個傾斜方向未映射自訂動作時，按住傾斜滾輪即可持續平滑捲動。
- **組合水平動作：**也可以將 **Gestures & Scrolling → Scroll Left** / **Scroll Right** 映射到任意按鍵或手勢。
- **側鍵捲動與 Trackpad Zoom：**在相容的 Logitech 滑鼠（例如 Lift）上，按住已設定的側鍵並轉動滾輪即可平滑捲動或縮放；任意滑鼠皆可綁定 **Gestures & Scrolling → Trackpad Zoom**（按住映射鍵並轉動滾輪縮放）。

## 個別 App 覆寫

只有 **Smooth Scroll 開關**本身可依 App 單獨覆寫（透過 **Mouse** 工作區的 **APP SCOPE**）。**Min Step**、**Speed Gain**、**Duration** 以及 **Reverse Vertical / Reverse Horizontal** 則為嚴格全域設定。詳見[個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)。

## 相關文件

- [解決 macOS 滑鼠捲動卡頓](/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos)
- [僅針對滑鼠反轉捲動方向](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
- [個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [捲動測試工具](/tools/mouse-scroll-test)
