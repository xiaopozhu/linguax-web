---
title: "設計師設定指南"
description: "為設計工作打造 LinguaX 設定：畫布友善的平滑捲動、指標速度與硬體 DPI、縮放與平移滑鼠快捷鍵及輸入法規則。"
keywords:
  - Mac 滑鼠 設計師設定
  - Mac 設計工具指標設定
  - Mac Figma 滑鼠映射
  - macOS 滑鼠縮放平移快捷鍵
---

# 設計師設定指南

設計工具同時考驗兩種手感：瀏覽靈感牆、畫板與規格文件時需要流暢滑順；微調像素、縮放畫布或按單鍵工具快捷鍵時，則需要穩定精準。這份設定藍圖專為 Figma、Sketch、Illustrator、Photoshop 與 Blender 工作流打造。

## 建議設定藍圖一覽

```mermaid
flowchart TD
    S(["設計師工作流"]) --> M["1. Mouse：Pointer Speed + 硬體 DPI<br/>+ 平滑捲動（修飾鍵縮放暫停／個別 App 關閉）"]
    M --> G["2. 畫布控制：Trackpad Zoom、水平捲動、<br/>Figma／Illustrator 專屬 App Scope 快捷鍵"]
    G --> I["3. Input Sources：設計工具鎖定英文<br/>確保單鍵快捷鍵 V / R / T / A 不失效"]
    I --> V["4. 驗證縮放、平移、切換桌面空間與快捷鍵"]
```

## 1. 調整 Pointer Speed、DPI 與畫布捲動

在左側欄開啟 **Mouse**：

1. **Pointer Speed 與硬體 DPI：**在 **Pointer & Scroll → DEVICE** 調整主力滑鼠的 **Pointer Speed**（依裝置獨立儲存）。若使用相容的 Logitech 滑鼠（如 MX Master 3S / 4 或 Lift），也可一併設定 **DPI** 滑桿，讓大尺寸外接螢幕上的移動比例更順手。請注意，Pointer Speed 調整的是 macOS 追蹤反應，而非切換 macOS 原生加速度曲線——在 macOS 14 以上版本，如果你偏好線性追蹤，可同時搭配系統的「**系統設定 → 滑鼠 → 進階 → 指標加速**」開關。
2. **畫布上的 Smooth Scroll：**開啟 **SMOOTH SCROLL → Enabled**，讓瀏覽器、Finder 與圖層面板捲動更流暢。
   - **自動修飾鍵繞過：**按住任一修飾鍵（`⌘`、`⌥`、`⌃`、`⇧` 或 `Fn`）時會自動暫停平滑捲動，因此 `⌘ + 捲動`／`⌥ + 捲動` 的畫布縮放仍維持精準段落感，不會滑過頭。
   - **必要時個別 App 關閉：**若特定工具（例如 3D 檢視區或向量畫布）始終更適合原始滾輪訊號，可在 **APP SCOPE** 中選取該 App，僅對它關閉 **Smooth Scroll**。

## 2. 映射畫布友善的滑鼠動作

需要特定工具專屬快捷鍵時，在 **APP SCOPE** 選取該設計 App；通用導覽則保留在 **Global**：

| 槽位與手勢 | 作用範圍 | 建議動作 | 實用原因 |
| --- | --- | --- | --- |
| `S1 · Click` / `S2 · Click` | Global | **Back** / **Forward** | 在瀏覽器參考圖、設計系統與 Finder 間快速前後切換 |
| `T · Drag Left / Right` | Global | **Switch Space Left / Right** | 在畫布桌面空間與參考資料／Slack 空間之間順暢切換 |
| `M` 或 `S2` + 滾輪 | Global / 設計 App | **Gestures & Scrolling → Trackpad Zoom** | 按住映射鍵並轉動滾輪，達到如軌跡板雙指般的平滑縮放 |
| `WL / WR`（或拇指滾輪） | Global | 水平捲動（未映射預設行為）或 **Scroll Left / Right** | 在寬廣的時間軸、畫框與畫板間橫向平移 |
| `S1 · Click` / `S2 · Click` | Figma / Sketch（App Scope） | 錄製快捷鍵（`⇧1` 縮放至全覽、`⇧2` 縮放至選取範圍，或 `⌘\` 切換介面） | 檢視畫框時解放左手 |
| `S2 · Long Press`（0.5 秒） | Global | **Screenshot & Recording → Capture Selection to Clipboard** | 快速擷取參考圖並直接貼進畫布 |

:::tip 相容 Logitech 滑鼠的側鍵捲動
在沒有拇指滾輪的相容 Logitech 滑鼠（例如 **Logi Lift**）上，你可以按住已設定的側鍵並轉動滾輪，進行平滑水平捲動或縮放。
:::

## 3. 用 Input Sources 防止設計工具快捷鍵失靈

Figma、Illustrator、Photoshop 與 Blender 的單鍵工具快捷鍵（`V`、`R`、`T`、`F`、`A`、`Space`），只要鍵盤停留在中文或其他非英文輸入法就會立刻失效。

開啟 **Input Sources**，啟用 **Automatic Switching**，並加入以下規則：

- **App Rules：**
  - `Figma` / `Sketch` / `Adobe Illustrator` / `Adobe Photoshop` / `Blender` → `ABC`（英文）
  - 團隊聊天工具（`Slack`、`WeChat`、`DingTalk`、`Messages`）→ 你的主要溝通語言
- **Web Rules**（支援 Safari、Chrome、Edge、Brave、Opera 與 Arc——不支援 Firefox）：
  - `figma.com` → `ABC`（讓網頁版 Figma 的單鍵快捷鍵同樣可靠）
  - 設計評審看板、設計 Wiki 或回饋工具 → 團隊常用書寫語言

## 4. 選用：以 AIx 協助介面微文案與利害關係人備註

撰寫 UX 文案、設計說明或雙語評論時，可開啟 **AIx → Actions**，將 **Simplify**、**Polish** 與 **Translate** 釘選到快捷選單。如果只想在文件、瀏覽器與聊天工具中顯示選取選單，可在 **AIx → Service** 中排除畫布類 App。

## 驗證清單

1. 在畫布上按住 `⌘` 或 `⌥` 並捲動縮放，確認平滑捲動會乾淨暫停。
2. 測試水平平移（拇指滾輪、滾輪傾斜或側鍵捲動）以及桌面空間切換。
3. 從團隊聊天 App 切回 Figma 並按下 `V` / `F` / `T`，確認輸入法已自動切回 `ABC`。

## 相關文件

- [平滑捲動](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [指標速度與硬體 DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [個別 App 覆寫](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [App 與網站規則](/docs/input-source/app-and-website-rules)
- [AIx 文字動作](/docs/aix/overview)
