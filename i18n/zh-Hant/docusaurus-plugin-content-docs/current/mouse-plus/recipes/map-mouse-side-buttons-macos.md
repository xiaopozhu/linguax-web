---
title: "在 Mac 映射滑鼠側鍵"
description: "在 macOS 重新映射任意 USB 或藍牙滑鼠的側鍵、拇指鍵與滾輪傾斜：上一頁／下一頁、切換桌面空間、快捷鍵與個別 App 覆寫。"
image: /img/linguax-mouse-settings.png
keywords:
  - macOS 映射滑鼠側鍵
  - macOS 自訂滑鼠按鍵
  - Mac 滑鼠按鍵怎麼設定
  - Mac MX Master 側鍵映射
  - macOS 滑鼠手勢設定
  - Mac 羅技滑鼠側鍵
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '在 macOS 上任意滑鼠都能映射側鍵嗎？', acceptedAnswer: {'@type': 'Answer', text: '可以。基礎側鍵映射、平滑捲動與 Pointer Speed 適用於任何 USB 或藍牙滑鼠，不需安裝驅動程式。此外，23 款增強辨識型號（主要是 Logitech MX Master、MX Anywhere、G502、M720、M750、M850 L、Lift 等）另解鎖互動式按鍵示意圖、額外具名槽位與 HID++ 硬體控制。'}},
    {'@type': 'Question', name: '為什麼滑鼠側鍵在 macOS 預設沒有反應？', acceptedAnswer: {'@type': 'Answer', text: 'macOS 原生設定中除了左／右鍵與基本捲動之外，並未內建額外滑鼠按鍵的管理選項。廠商套件通常只支援自家品牌，且常要求登入帳號或常駐龐大背景代理程式。LinguaX 以單一約 10 MB 原生 App 跨品牌解決映射問題。'}},
    {'@type': 'Question', name: '映射 MX Master 側鍵需要安裝 Logi Options+ 嗎？', acceptedAnswer: {'@type': 'Answer', text: '不需要。LinguaX 可透過藍牙與 Bolt／Unifying HID++ 直接與 MX Master 2S/3/3S/4 通訊，無須安裝 Logi Options+ 即可管理側鍵、拇指鍵、Scroll Mode、拇指滾輪、硬體 DPI 與 SmartShift。'}},
    {'@type': 'Question', name: '在 Mac 上可以為滑鼠按鍵設定長按或滑動手勢嗎？', acceptedAnswer: {'@type': 'Answer', text: '可以。多數按鍵支援 Click、Double-Click、0.5 秒 Long Press、四方向 Directional Drag（Release / Threshold / Interval）與 Modifier Hold。其中拇指鍵（T）的長按需要可辨識的 Logitech HID++ 滑鼠，而滾輪傾斜／拇指滾輪槽位（WL/WR）僅支援 Click。'}},
    {'@type': 'Question', name: '睡眠喚醒或藍牙重連後映射還會正常嗎？', acceptedAnswer: {'@type': 'Answer', text: '會。藍牙滑鼠在睡眠喚醒或切換 Easy-Switch 頻道後會自動恢復，不需要重啟 LinguaX；有線 Logitech G 系列滑鼠在喚醒後同樣會順暢恢復。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '如何在 macOS 映射滑鼠側鍵',
  description: '使用 LinguaX 在 macOS 映射滑鼠側鍵、拇指鍵與滾輪傾斜——免廠商驅動，適用任意 USB 或藍牙滑鼠。',
  totalTime: 'PT3M',
  step: [
    {'@type': 'HowToStep', name: '安裝 LinguaX 並授予權限', text: '安裝 LinguaX（約 10 MB 原生 Mac App），並在 General → Permissions 授予輔助使用（Accessibility）與輸入監控（Input Monitoring）權限。'},
    {'@type': 'HowToStep', name: '開啟 Mouse 並點按按鍵槽位', text: '開啟左側欄的 Mouse，點按滑鼠示意圖上的目標槽位（Side 1–4、Middle、Thumb、Scroll Mode、WL/WR、AR 或 G7–G9）。'},
    {'@type': 'HowToStep', name: '選擇手勢與動作', text: '選擇 Click、Double-Click、Long Press、Directional Drag 或 Modifier Hold，並綁定 System Feature、開啟 App、Media Control、Keyboard Shortcut、Apple 捷徑或 Toggle Scroll Wheel Mode。'},
    {'@type': 'HowToStep', name: '以 Test Gestures 驗證', text: '點按 Save 後，用左欄的 Test Gestures 確認觸發正常，再回到日常 App 中體驗。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# 在 Mac 映射滑鼠側鍵

macOS 預設會忽略滑鼠上的額外按鍵。透過 LinguaX，你可以在**任何 USB 或藍牙滑鼠**上重新映射側鍵、中鍵、拇指鍵、滾輪傾斜與型號專屬按鍵——免廠商驅動程式、免核心延伸功能、免強制帳號——還能針對個別 App 自訂不同映射。

## 支援的按鍵與動作

- **具名槽位：**`Middle (M)`、`Side 1–4 (S1–S4)`、`Thumb (T)`、`Scroll Mode (SM)`、`Wheel Tilt / Thumb Wheel (WL/WR)`、MX Master 4 的 `Actions Ring (AR)`、G502 系列的 `G7 / G8 / G9`，以及 `Extra 1–5`。*（基礎功能適用任意 USB／藍牙滑鼠；互動示意圖與額外槽位涵蓋 23 款增強辨識型號。）*
- **單鍵支援手勢：****Click**、**Double-Click**、**Long Press**（0.5 秒；`Thumb` 長按需 Logitech HID++）、**Drag Up / Down / Left / Right**（**Release / Threshold / Interval**），以及獨佔的 **Modifier Hold**（`Fn` 或左／右 `⌘ ⌥ ⌃ ⇧`）。`WL/WR` 僅支援 **Click**。
- **動作分類：****System Features**、**Apps & Windows**（含 Open Application）、**Document Editing**、**Finder Actions**、**Screenshot & Recording**、**Tabs & Navigation**、**Gestures & Scrolling**（Switch Space、Trackpad Zoom、Scroll Left/Right）、**Developer**、**Media Control**、**Automation**（Apple 捷徑）、**Toggle Scroll Wheel Mode**（SmartShift），以及 **Keyboard Shortcut**（含 `Fn` 組合、獨立 `Delete`／`Forward Delete` 與左右修飾鍵區分）。

## 逐步設定方式

1. 在 **General → Permissions** 授予**輔助使用（Accessibility）**與**輸入監控（Input Monitoring）**權限。
2. 開啟左側欄的 **Mouse**，並點按滑鼠示意圖上的目標按鍵槽位。
3. 在 **APP SCOPE** 中選擇 **Global** 或特定 App。
4. 點按手勢列（建議先從 **Click** 開始），在右側下拉選單挑選動作，再點按 **Save**。
5. 點按左欄的 **Test Gestures**，確認按鍵註冊穩定無誤。

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 MX Master 3S 按鍵槽位、APP SCOPE 列、Side 2 手勢以及展開的動作選單"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## 六個實戰側鍵配置範例

先從一兩組每天都能省下大量手部移動的綁定開始：

| 工作場景 | 槽位與手勢 | 動作 |
| --- | --- | --- |
| **瀏覽網頁與 Finder** | `S1 · Click` / `S2 · Click` | **Tabs & Navigation → Back / Forward** |
| **視窗與桌面空間切換** | `S2 · Drag Left / Right`（或 `T · Drag`） | **Gestures & Scrolling → Switch Space Left / Right** |
| **即時視窗總覽** | `T · Click` 或 `M · Click` | **System Features → Mission Control** |
| **開發者快速操作** | `S2 · Long Press`（0.5 秒） | **Developer → Copy File Path** 或 **Open Terminal Here** |
| **按住說話語音輸入** | `S1 · Modifier Hold` | **Fn**（系統聽寫／Typeless）或 **Right Option** |
| **設計畫布縮放** | `M` 或 `S2` + 滾輪 | **Gestures & Scrolling → Trackpad Zoom**（按住按鍵並捲動） |

不同型號的滑鼠會自動保有各自的按鍵設定（兩支完全相同的型號共用同一份設定）。你也可以透過左欄的 **Import / Export** 備份或分享滑鼠映射，或透過 **iCloud** 在多台 Mac 之間自動同步。

## 排解快速檢查

- 在 **General → Permissions** 確認 **Accessibility** 與 **Input Monitoring** 皆為 **Granted**（macOS 27.3+ 請參閱[macOS 27.3 說明](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
- 如果其他工具（Logi Options+、BetterMouse、Mac Mouse Fix、SteerMouse）正在爭搶同一顆按鍵，請點按 **Test Gestures** 下方的 **Buttons or scrolling not working?**，或參閱[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)。

## 常見問題

### 在 macOS 上任意滑鼠都能映射側鍵嗎？

可以。平滑捲動、Pointer Speed 與標準單擊層級的按鍵映射適用於任何 USB 或藍牙滑鼠，不需安裝驅動程式。23 款增強辨識型號（主要是 Logitech MX Master、MX Anywhere、G502、M720、M750、M850 L 與 Lift）另增加互動示意圖、額外具名槽位與 HID++ 硬體控制。

### 映射 MX Master 側鍵需要安裝 Logi Options+ 嗎？

不需要。LinguaX 直接透過藍牙與 Bolt／Unifying HID++ 與 MX Master 2S/3/3S/4 通訊，無須安裝 Logi Options+ 即可處理側鍵、拇指鍵、Scroll Mode、拇指滾輪、硬體 DPI 與 SmartShift。詳見[不使用 Logi Options+ 設定 MX Master 3S](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)。

### 在 Mac 上可以為滑鼠按鍵設定長按或滑動手勢嗎？

可以。多數按鍵支援 Click、Double-Click、0.5 秒 Long Press 與四方向拖曳；其中拇指鍵（`T`）長按需搭配可辨識的 Logitech HID++ 型號，而 `WL/WR` 僅支援 Click。

### 睡眠喚醒或藍牙重連後映射還會正常嗎？

會。macOS 睡眠喚醒後，藍牙裝置與有線 Logitech G 系列滑鼠皆會自動恢復運作，無須重新啟動 LinguaX。

## 立即開始

LinguaX 提供免費下載與 **30 天完整功能試用**——免帳號、不收集行為遙測。如果合用，只需 **$9.9 一次買斷，涵蓋 3 台裝置**（無訂閱制）。

**[下載 LinguaX](/download)**，免費試用 30 天並開始自訂滑鼠按鍵。

## 各型號側鍵指南

- [MX Master 4](/docs/mouse-plus/models/mx-master-4)——8 個槽位，含 **Actions Ring（`AR`）**
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) 與 [MX Master 3](/docs/mouse-plus/models/mx-master-3)——7 個槽位，含拇指鍵與拇指滾輪
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) 與 [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3)——精巧行動配置
- [Logitech G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) 與 [G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight)——通用 HID 側鍵設定
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) 與 [MX Ergo](/docs/mouse-plus/models/mx-ergo)——垂直人體工學與軌跡球配置

## 相關文件

- [按鍵與側鍵映射](/docs/mouse-plus/fundamentals/button-mapping)
- [手勢映射](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse 概覽](/docs/mouse-plus/overview)
- [Mac 按住說話語音輸入](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [macOS 上的 Mac Mouse Fix 替代方案](/docs/comparisons/mac-mouse-fix-alternative-macos)
- [開發者設定指南](/docs/getting-started/setup-for-developers)
