---
title: "Mac 按住說話語音輸入"
description: "用 LinguaX Modifier Hold（Fn 或左右修飾鍵）將滑鼠側鍵變成 macOS 按住說話開關，適用系統聽寫、Typeless 與 Wispr Flow。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - Mac 按住說話
  - Mac 按住說話語音輸入
  - 滑鼠按鍵按住說話
  - 按住 Fn 鍵語音聽寫 Mac
  - macOS 聽寫快捷鍵滑鼠
  - macOS 語音輸入按住說話
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '除了 macOS 系統聽寫之外，其他語音工具也適用嗎？', acceptedAnswer: {'@type': 'Answer', text: '適用。任何以 Fn（地球）鍵觸發的語音工具——包含 Typeless、Wispr Flow、superwhisper、MacWhisper 與 macOS 系統聽寫——只要將 Modifier Hold 設為 Fn 即可開箱即用。LinguaX Modifier Hold 亦支援獨立的左／右 Command、Control、Shift 與 Option 鍵，適合使用單一修飾鍵按住說話的 App。'}},
    {'@type': 'Question', name: '需要 Logitech 滑鼠嗎？', acceptedAnswer: {'@type': 'Answer', text: '不需要。任何具備閒置側鍵的 USB 或藍牙滑鼠都能使用。23 款增強辨識型號（主要為 Logitech MX Master、MX Anywhere、G502、M720、Lift 等）提供互動式按鍵示意圖，但 Modifier Hold 跨品牌皆可使用。'}},
    {'@type': 'Question', name: '睡眠喚醒後按鍵映射還會正常嗎？', acceptedAnswer: {'@type': 'Answer', text: '會。藍牙滑鼠會在喚醒後自動重新連線，LinguaX 亦會重新整理輸入服務，按住說話按鍵不需重啟就能繼續運作。'}},
    {'@type': 'Question', name: '如果我的語音工具使用 Option + Space 這類非修飾鍵組合呢？', acceptedAnswer: {'@type': 'Answer', text: 'Modifier Hold 僅支援修飾鍵（Fn 以及左／右 Command、Control、Shift、Option）。如果你的語音工具需要非修飾鍵組合（例如 Option + Space 或 Fn + Space），請改將 Click 手勢映射到 Keyboard Shortcut——請注意 Keyboard Shortcut 送出的是單次觸發按鍵（適合切換式聽寫模式），而非持續按住。'}},
    {'@type': 'Question', name: 'LinguaX 的費用是多少？', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX 提供 30 天完整功能免費試用（免註冊帳號），之後為 $9.9 一次買斷的永久授權，涵蓋 3 台裝置（無訂閱制）。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '如何在 macOS 用滑鼠按鍵設定按住說話語音輸入',
  description: '透過 LinguaX Modifier Hold 將滑鼠側鍵綁定為 Fn（地球）鍵，並將語音工具熱鍵設為 Fn——按住說話、放開停止。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: '授予 macOS 權限', text: '開啟 LinguaX 的 General → Permissions，確認 Accessibility 與 Input Monitoring 均顯示為 Granted。'},
    {'@type': 'HowToStep', name: '開啟 Mouse 並挑選閒置按鍵', text: '在左側欄開啟 Mouse，選擇一顆平常不用於基本點按或捲動的側鍵或拇指鍵。'},
    {'@type': 'HowToStep', name: '指派 Modifier Hold → Fn', text: '點按 Modifier Hold 手勢列，在下拉選單選擇 Fn，然後點按 Save。'},
    {'@type': 'HowToStep', name: '對齊語音工具熱鍵', text: '在你的語音 App（Typeless、Wispr Flow、superwhisper、MacWhisper）或 macOS 系統聽寫中，將觸發鍵設為 Fn（地球）鍵。'},
    {'@type': 'HowToStep', name: '在純文字欄位測試', text: '點進備忘錄或文字編輯，按住滑鼠按鍵開口說話，放開即停止。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Mac 按住說話語音輸入

**按住說話語音輸入**最順手的方式，就是拇指按住滑鼠鍵開口、放開立刻貼上文字——不必擔心忘記關閉切換狀態，也不用伸手去夠鍵盤角落的 **Fn（地球）** 鍵。LinguaX 的 **Modifier Hold** 能把任何一顆閒置的滑鼠側鍵變成零延遲的實體按住說話開關。

## Modifier Hold 的運作方式

LinguaX 本身**不會**錄音——它只會精準送出你的語音工具所監聽的 macOS 修飾鍵狀態：

- **按住滑鼠按鍵** → LinguaX 立即送出按住 **Fn（地球）** 鍵（零延遲）。
- **放開滑鼠按鍵** → LinguaX 立即釋放 **Fn（地球）** 鍵，語音工具隨即結束錄音並插入文字。

```mermaid
sequenceDiagram
    participant U as 使用者
    participant M as 滑鼠側鍵
    participant L as LinguaX
    participant V as 語音工具
    U->>M: 按住按鍵
    M->>L: 按下事件
    L->>V: 持續送出 Fn（地球）修飾鍵
    V->>V: 開始錄音
    Note over U,V: 按住期間說話
    U->>M: 放開按鍵
    M->>L: 放開事件
    L->>V: 釋放 Fn（地球）修飾鍵
    V->>V: 停止並插入文字
```

## 設定步驟

1. 開啟 **General → Permissions**，確認 **Accessibility** 與 **Input Monitoring** 皆顯示為 **Granted**（macOS 27.3+ 請參閱[macOS 權限](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 在左側欄開啟 **Mouse**，點按一顆閒置的側鍵或拇指鍵（例如 `S1`、`S2` 或 `T`）。
3. 在 **BUTTON PRESS** 底下點選 **Modifier Hold** 列。
4. 從 **ACTION** 下拉選單選擇 **Fn**，並點按 **Save**。

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 Side 1 的 Modifier Hold 動作選擇器，包含 Fn 以及左／右 Command、Control、Shift、Option 選項"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note 單鍵獨佔
**Modifier Hold** 會獨佔該顆按鍵，以確保按下與放開零延遲。儲存後，原本綁定在同一按鍵上的其他手勢會被取代。
:::

## 同步設定你的語音工具

語音輸入教學一律建議優先使用 **Fn（地球）** 鍵，因為它最不容易與日常打字快捷鍵衝突：

- **Typeless：**預設即使用 **Fn**——詳見[在 Mac 用滑鼠按鍵觸發 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)。
- **Wispr Flow / superwhisper / MacWhisper：**將按住說話熱鍵設為 **Fn（地球）**（若你偏好獨立修飾鍵如 **Right Option**，也在 LinguaX 的 Modifier Hold 下拉選單挑選對應的左右修飾鍵即可）。詳見[Wispr Flow 與 superwhisper 快捷鍵設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)。
- **內建 macOS 聽寫：**偏向切換式而非按住說話——詳見[用滑鼠按鍵觸發 macOS 聽寫](/docs/mouse-plus/recipes/macos-dictation-mouse-button)。

:::tip 避免 macOS 攔截地球鍵
如果按下 Fn 會跳出表情符號選擇器或切換輸入法，而不是觸發語音工具，請開啟「**系統設定 → 鍵盤**」，將「**按下 🌐 鍵以**」設為「**不做任何動作**」。
:::

## 排解快速檢查

- **按鍵無法觸發錄音：**確認 **General → Permissions** 中的 **Accessibility** 與 **Input Monitoring** 均為 **Granted**，並在 **Mouse → Test Gestures** 測試按鍵是否正常觸發。
- **在備忘錄有效但在其他 App 無效：**請確認語音 App 本身已取得**麥克風**與**輔助使用／輸入監控**權限。
- **觸發的仍是舊動作：**檢查是否有其他滑鼠工具（Logi Options+、BetterMouse、Karabiner）正在攔截同一按鍵——詳見[與其他工具的衝突](/docs/troubleshooting/conflicts-with-other-tools)。

## 常見問題

### 除了 macOS 系統聽寫之外，其他語音工具也適用嗎？

適用。任何以 **Fn（地球）** 鍵觸發的語音工具——Typeless、Wispr Flow、superwhisper、MacWhisper 或 macOS 聽寫——都能直接使用。LinguaX 的 Modifier Hold 亦支援獨立的左／右 Command、Control、Shift 與 Option 鍵，適合設定單一修飾鍵觸發的 App。

### 如果我的語音工具使用 Option + Space 這類非修飾鍵組合呢？

**Modifier Hold** 僅支援修飾鍵（`Fn` 與左／右 `⌘ ⌥ ⌃ ⇧`），不支援字母鍵或空白鍵。若需觸發 `⌥ + Space` 或 `Fn + Space` 等多鍵組合，請為一般 **Click** 手勢綁定 **Keyboard Shortcut**——它會送出單次俐落觸發，適合**切換模式**（按一下開始、再按一下停止），而非持續按住。

### 需要 Logitech 滑鼠嗎？

不需要。任何具備閒置側鍵的 USB 或藍牙滑鼠都能使用。

### 睡眠喚醒後按鍵映射還會正常嗎？

會。睡眠喚醒後藍牙裝置與 LinguaX 輸入服務皆會自動恢復，不需要重新啟動。

## 立即開始

LinguaX 提供免費下載與 **30 天完整功能試用**——免帳號、不收集行為遙測。如果合用，只需 **$9.9 一次買斷，涵蓋 3 台裝置**（無訂閱制）。

**[下載 LinguaX](/download)**，免費試用 30 天，快速建立滑鼠按鍵按住說話工作流。

## 相關文件

- [在 Mac 用滑鼠按鍵觸發 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)
- [Mac 最佳按住說話 App 推薦](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Wispr Flow 與 superwhisper 快捷鍵設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [用滑鼠按鍵觸發 macOS 聽寫](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [按鍵與側鍵映射](/docs/mouse-plus/fundamentals/button-mapping)
- 相關文章：[在 Mac 上用滑鼠按鍵實現按住說話](/blog/push-to-talk-on-mac-with-a-mouse)
