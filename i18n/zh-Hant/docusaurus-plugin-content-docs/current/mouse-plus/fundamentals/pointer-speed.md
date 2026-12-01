---
title: "指標速度與硬體 DPI"
description: "在 LinguaX 為任意滑鼠設定依裝置儲存的 Pointer Speed，並在相容 Logitech 滑鼠直接調整 HID++ 硬體 DPI 與 SmartShift。"
image: /img/linguax-mouse.png
keywords:
  - Mac 滑鼠指標速度
  - Mac Logitech 硬體 DPI
  - Mac 依裝置設定滑鼠速度
  - Mac 免 Options 調整 SmartShift
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 指標速度與硬體 DPI

macOS 對所有外接滑鼠只提供同一條共用的追蹤速度滑桿。LinguaX 的 **Mouse → Pointer & Scroll → DEVICE** 區域將**軟體 Pointer Speed**（適用任意滑鼠，依裝置獨立儲存）與**硬體 DPI / SmartShift**（在相容 Logitech 滑鼠上透過 HID++ 直接控制，無須 Logi Options+ 或 G HUB）清楚分開。

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 Pointer & Scroll → DEVICE 中針對 MX Master 3S 分開呈現的 Pointer Speed 與硬體 DPI 滑桿"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Pointer Speed、硬體 DPI 與 macOS 系統設定的差異

這三項控制項分別運作於不同層級，了解差異可避免重複或互相衝突的調整：

| 控制項 | 所在位置 | 作用範圍 | 實際變更內容 |
| --- | --- | --- | --- |
| **Pointer Speed** | LinguaX **Mouse → Pointer & Scroll → DEVICE**（`0.1` – `5.0`，預設 `1.0`） | **依裝置儲存**（任意 USB / 藍牙滑鼠） | 即時寫入 macOS 底層 `HIDMouseAcceleration` 追蹤反應，無須重啟 |
| **硬體 DPI** | LinguaX **Mouse → Pointer & Scroll → DEVICE**（相容 Logitech 滑鼠顯示） | **依裝置儲存**（Logitech HID++：藍牙、Bolt、Unifying、Lightspeed 與有線 G 系列） | 直接調整滑鼠硬體感測器的原生每英吋點數（DPI）解析度 |
| **macOS 指標加速** | macOS **系統設定 → 滑鼠 → 進階…**（macOS 14 Sonoma 及更新版本） | 全域 macOS 設定 | 開啟或關閉 macOS 原生的指標加速度曲線 |

:::important Pointer Speed 不是關閉加速度的開關
**Pointer Speed** 提供比 macOS 原生追蹤速度滑桿更廣的調整範圍，但它本身**不會**關閉 macOS 的指標加速度曲線。如果你想要 1:1 線性移動手感，請參閱[在 Mac 關閉滑鼠加速](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)。
:::

## 依裝置儲存的 Pointer Speed

每支滑鼠都會自動保有獨立的 **Pointer Speed** 數值：

- 靈敏的桌面主力滑鼠與較慢的隨身滑鼠可各自記住自己的數值——滑鼠連上瞬間 LinguaX 就會自動套用，不需手動切換設定檔。
- 拖曳滑桿時即時生效，無須重新啟動 App。
- **同型號多台注意：**兩支完全相同型號的滑鼠（相同的 USB/BLE VID:PID）會共用同一份裝置設定。

```mermaid
flowchart TD
    C["滑鼠連線或喚醒"] --> E{"此裝置是否有<br/>已儲存設定？"}
    E -- 是 --> A["套用已儲存的 Pointer Speed<br/>+ 若支援則恢復 Logitech 硬體 DPI"]
    E -- 否 --> D["套用預設 Pointer Speed 1.0<br/>並保留裝置目前的 DPI"]
    A --> W["立即就緒，無須重啟"]
    D --> W
```

## Logitech 硬體 DPI（無線與有線 G 系列）

在相容的 Logitech 滑鼠上，**Pointer & Scroll → DEVICE** 中 **Pointer Speed** 正下方會顯示獨立的 **DPI** 滑桿：

- **連線支援：**適用於**藍牙**、**Bolt / Unifying / LIGHTSPEED** 接收器，以及**有線 USB Logitech G 系列**滑鼠（例如 G502 HERO）。
- **睡眠喚醒自動恢復：**macOS 睡眠喚醒、Easy-Switch 頻道切換或接收器重新連線後，已儲存的 DPI 會自動重新套用。
- **恢復硬體預設：**點按 **ACTIONS** 下的 **Reset Defaults**，會將相容 Logitech 滑鼠恢復為裝置回報的硬體預設 DPI。

### 調校建議：妥善搭配硬體 DPI 與 Pointer Speed

1. 如果你的滑鼠支援硬體 **DPI**，請**先調整 DPI** 以配合螢幕解析度（例如 27 吋 4K/5K 螢幕約 `1,000`–`1,600` DPI；MacBook 內建螢幕約 `800`–`1,200` DPI）。
2. 一開始先將 **Pointer Speed** 維持在 `1.0`，之後只做些微上下微調來對齊手感。

## Logitech SmartShift（Toggle Scroll Wheel Mode）

針對配備電磁式 MagSpeed / SmartShift 滾輪的相容 Logitech 滑鼠（如 MX Master 3 / 3S / 4 與 MX Anywhere 3 / 3S），無須 Logi Options+ 即可直接切換**段落式**與**無段自由捲動**模式：

1. 開啟 **Mouse**，點按想用來切換模式的按鍵（通常是滾輪後方的 `SM` Scroll Mode 槽位，或任一側鍵）。
2. 選擇手勢（例如 `Click`），並在動作選單中選擇 **Toggle Scroll Wheel Mode**。

## 相關文件

- [在 Mac 關閉滑鼠加速](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)
- [平滑捲動](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [裝置相容性](/docs/mouse-plus/device-compatibility)
- [滑鼠問題排解](/docs/troubleshooting/mouse-issues)
