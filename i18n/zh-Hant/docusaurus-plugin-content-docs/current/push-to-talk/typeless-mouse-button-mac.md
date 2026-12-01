---
title: "在 Mac 用滑鼠按鍵觸發 Typeless"
description: "透過 LinguaX Modifier Hold（Fn）將滑鼠側鍵設為 macOS 上 Typeless 的按住說話觸發鍵：按住開口、放開插入文字。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - Typeless 滑鼠觸發
  - Typeless 滑鼠按鍵
  - Typeless 快捷鍵 Mac
  - Typeless 按住說話
  - 用滑鼠觸發 Typeless
  - Typeless Fn 鍵 滑鼠按鍵
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '可以用滑鼠按鍵觸發 Typeless 嗎？', acceptedAnswer: {'@type': 'Answer', text: '可以。Typeless 預設使用 Fn（地球）鍵作為按住說話熱鍵。LinguaX Modifier Hold 能讓滑鼠側鍵在按住期間持續送出 Fn 鍵，因此按住滑鼠即可開始 Typeless 語音輸入，放開就自動插入文字。'}},
    {'@type': 'Question', name: '為什麼按下 Fn 時 Typeless 沒有反應？', acceptedAnswer: {'@type': 'Answer', text: 'macOS 預設會攔截地球／Fn 鍵（用於顯示表情符號與符號或切換輸入法）。請開啟「系統設定 → 鍵盤」，將「按下 🌐／Fn 鍵以」設為「不做任何動作」，讓 Typeless 穩定收到按鍵訊號。'}},
    {'@type': 'Question', name: '也支援 Typeless 的免持（hands-free）模式嗎？', acceptedAnswer: {'@type': 'Answer', text: '支援。如果你偏好切換式聽寫，可以改用 LinguaX 的 Keyboard Shortcut 動作，將 Click 手勢綁定到 Typeless 的免持快捷鍵（預設為 Fn + Space），而非使用 Modifier Hold。'}},
    {'@type': 'Question', name: '需要 Logitech 滑鼠嗎？', acceptedAnswer: {'@type': 'Answer', text: '不需要。任何具備閒置側鍵的 USB 或藍牙滑鼠都適用。可辨識的 Logitech 型號提供互動式示意圖，但 Modifier Hold 跨品牌皆可運作。'}},
    {'@type': 'Question', name: 'LinguaX 的費用是多少？', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX 提供 30 天完整功能免費試用（免註冊帳號），之後為 $9.9 一次買斷的永久授權，涵蓋 3 台裝置（無訂閱制）。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '如何在 macOS 用滑鼠按鍵觸發 Typeless 語音輸入',
  description: '透過 LinguaX Modifier Hold 將滑鼠側鍵設為按住 Fn（地球）鍵，直接用滑鼠按住與放開控制 Typeless 語音輸入。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: '取消 macOS 對地球鍵的預設攔截', text: '開啟「系統設定 → 鍵盤」，將「按下 🌐／Fn 鍵以」設為「不做任何動作」。'},
    {'@type': 'HowToStep', name: '在 Typeless 保留 Fn 預設值', text: '在 Typeless → Settings → Shortcuts 中保留預設的 Fn 按住說話熱鍵。'},
    {'@type': 'HowToStep', name: '確認 LinguaX 權限並開啟 Mouse', text: '在 General → Permissions 確認 Accessibility 與 Input Monitoring 均為 Granted，然後開啟左側欄的 Mouse。'},
    {'@type': 'HowToStep', name: '為側鍵綁定 Modifier Hold → Fn', text: '選取一顆閒置側鍵或拇指鍵，點按 Modifier Hold，選擇 Fn 並點按 Save。'},
    {'@type': 'HowToStep', name: '在純文字欄位測試', text: '點進備忘錄或文字編輯，按住滑鼠按鍵說話並放開，確認 Typeless 插入文字。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# 在 Mac 用滑鼠按鍵觸發 Typeless

**Typeless** 預設以按住 **Fn（地球）鍵** 作為按住說話觸發鍵——但工作途中伸手去按 `Fn` 並不順手，且許多外接鍵盤與巨集工具甚至無法送出真正的 macOS `Fn` 狀態旗標。LinguaX 的 **Modifier Hold** 能把真正的 `Fn` 按住訊號直接放到滑鼠側鍵上：按住說話、放開插入文字。

## 四個步驟完成設定

### 1. 取消 macOS 對地球鍵的預設攔截

macOS 預設會將地球／Fn 鍵用於**顯示表情符號與符號**或**更改輸入來源**，導致 Typeless 無法穩定接收到按鍵：

1. 開啟「**系統設定 → 鍵盤**」。
2. 找到「**按下 🌐／Fn 鍵以**」。
3. 將其設為「**不做任何動作**」。

### 2. 確認 Typeless 使用 Fn

在 **Typeless → Settings → Shortcuts** 中保留預設的 **Fn** 按住說話熱鍵。*（如果你之後把 Typeless 改綁成 Right Option 等左右修飾鍵，LinguaX 的 Modifier Hold 也同樣支援。）*

### 3. 在 LinguaX 綁定滑鼠按鍵

1. 在 **General → Permissions** 確認 **Accessibility** 與 **Input Monitoring** 皆顯示 **Granted**（macOS 27.3+ 請參閱[macOS 27.3 說明](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 在左側欄開啟 **Mouse**，選取一顆閒置的側鍵或拇指鍵（`S1`、`S2` 或 `T`）。
3. 在 **BUTTON PRESS** 下點選 **Modifier Hold** 列。
4. 從 **ACTION** 下拉選單選擇 **Fn**，然後點按 **Save**。

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 Modifier Hold 動作選擇器，包含 Fn 與左／右修飾鍵選項"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note 單鍵獨佔
**Modifier Hold** 會獨佔這顆按鍵，讓按住與放開零延遲。儲存後，先前綁定在同一按鍵上的手勢會被取代。
:::

### 4. 實際測試

點進備忘錄或任意文字輸入欄，**按住**滑鼠按鍵開口說話，再**放開**。Typeless 會立刻將整理好的文字插入游標處。

## 偏好切換模式？搭配 Typeless 免持模式

念長段內容時如果覺得一直按著會累，Typeless 提供免持模式（預設 **`Fn + Space`**——按一下開始，再按一下結束）：

1. 在 LinguaX **Mouse** 頁面選取你想用的側鍵。
2. 點按 **Click** 列，並選擇 **Keyboard Shortcut**。
3. 錄製 **`Fn + Space`**（LinguaX 的快捷鍵錄製器原生支援擷取 `Fn` 組合鍵），點按 **Save**。

你也可以用同樣方式映射其他 Typeless 快捷鍵，例如 **Translate**（`Fn + Left Shift`）或 **Ask AI**（`⌘ + ⇧ + A`）。

## 疑難排解

- **按住按鍵時 Typeless 沒有啟動：**確認 macOS 的「**按下 🌐／Fn 鍵以**」已設為「**不做任何動作**」（步驟 1），確認 LinguaX 已取得 **Accessibility** 與 **Input Monitoring** 權限，並在 **Mouse → Test Gestures** 測試該按鍵。
- **有開始聽寫但文字沒有插入：**請到 macOS 系統設定檢查 Typeless 本身的**麥克風**與**輔助使用／輸入監控**權限。
- **其他滑鼠工具攔截了按鍵：**請參閱[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)，確保只由 LinguaX 處理這顆按鍵。

## 常見問題

### 可以用滑鼠按鍵觸發 Typeless 嗎？

可以。Typeless 預設以 **Fn（地球）** 作為按住說話熱鍵，而 LinguaX 的 **Modifier Hold** 會在你按住滑鼠按鍵的整段期間送出真正的 `Fn` 修飾鍵訊號。

### 為什麼按下 Fn 時 Typeless 沒有反應？

macOS 預設會把地球鍵拿去開表情符號或切換輸入法。請將「**系統設定 → 鍵盤 → 按下 🌐／Fn 鍵以**」設為「**不做任何動作**」。

### 也支援 Typeless 的免持（hands-free）模式嗎？

支援——只要將 **Click** 手勢綁定到 **Keyboard Shortcut** 並錄製 `Fn + Space` 即可。

### 需要 Logitech 滑鼠嗎？

不需要。任何具備閒置側鍵的 USB 或藍牙滑鼠都能使用。

## 立即開始

LinguaX 提供免費下載與 **30 天完整功能試用**——免帳號、不收集行為遙測。如果合用，只需 **$9.9 一次買斷，涵蓋 3 台裝置**（無訂閱制）。

**[下載 LinguaX](/download)**，免費試用 30 天，把 Typeless 觸發鍵搬到滑鼠上。

## 相關文件

- [Mac 按住說話語音輸入](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Wispr Flow 與 superwhisper 快捷鍵設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [Mac 最佳按住說話 App 推薦](/docs/push-to-talk/best-push-to-talk-app-mac)
- [用滑鼠按鍵觸發 macOS 聽寫](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [按鍵與側鍵映射](/docs/mouse-plus/fundamentals/button-mapping)
