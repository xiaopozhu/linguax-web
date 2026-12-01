---
title: "マウスボタンで Typeless を起動する"
description: "LinguaXのModifier Hold (Fn)でマウスのサイドボタンをTypelessのプッシュトゥトークに設定。長押しで話し、離してテキスト入力する手順を解説します。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - Typeless マウス トリガー
  - Typeless マウスボタン
  - Typeless ホットキー Mac
  - Typeless プッシュトゥトーク
  - Typeless マウス起動
  - Typeless Fn キー マウスボタン
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'Typeless をマウスボタンで起動できますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。Typeless の既定のホールドトゥトークキーは Fn (Globe) です。LinguaX の Modifier Hold を使えばマウスサイドボタンを押している間だけ Fn を押し続けられるため、長押しで Typeless 音声入力を開始し、離すとテキストが挿入されます。'}},
    {'@type': 'Question', name: 'Fn を押しても Typeless が反応しなくなるのはなぜですか？', acceptedAnswer: {'@type': 'Answer', text: 'macOS が既定で Globe / Fn キーを「絵文字と記号を表示」や「入力ソースを変更」に割り当てているためです。システム設定 → キーボードで「🌐/Fn キーを押して」を「何もしない」にすると Typeless へ確実に届きます。'}},
    {'@type': 'Question', name: 'Typeless のハンズフリーモードにも対応しますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。トグル式の音声入力を好む場合は、Modifier Hold の代わりに Click ジェスチャーへ LinguaX の Keyboard Shortcut アクションを割り当て、Typeless のハンズフリーショートカット（既定は Fn + Space）を記録してください。'}},
    {'@type': 'Question', name: 'Logitech マウスが必要ですか？', acceptedAnswer: {'@type': 'Answer', text: 'いいえ。空いているサイドボタンがある任意の USB / Bluetooth マウスで動作します。認識済み Logitech モデルではインタラクティブな図も表示されますが、Modifier Hold 自体はメーカーを問いません。'}},
    {'@type': 'Question', name: 'LinguaX の価格はいくらですか？', acceptedAnswer: {'@type': 'Answer', text: 'アカウント登録不要の30日間全機能無料トライアルがあり、その後は3台まで使える $9.9 一括払いの Lifetime ライセンスです（サブスクリプションはありません）。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'macOS でマウスボタンから Typeless 音声入力を起動する方法',
  description: 'LinguaX の Modifier Hold でマウスサイドボタンに Fn (Globe) 長押しを割り当て、マウス操作だけで Typeless 音声入力を使う手順です。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: 'macOS による Globe キーの横取りを止める', text: 'システム設定 → キーボードを開き、「🌐/Fn キーを押して」を「何もしない」に設定します。'},
    {'@type': 'HowToStep', name: 'Typeless 側の Fn 設定を維持する', text: 'Typeless → Settings → Shortcuts で既定の Fn ホールドトゥトークホットキーをそのままにします。'},
    {'@type': 'HowToStep', name: 'LinguaX の権限を確認して Mouse を開く', text: 'General → Permissions で Accessibility と Input Monitoring が Granted であることを確認し、左サイドバーで Mouse を開きます。'},
    {'@type': 'HowToStep', name: 'サイドボタンに Modifier Hold → Fn を割り当てる', text: '空いているサイドボタンまたはサムボタンを選び、Modifier Hold をクリックして Fn を選択し Save をクリックします。'},
    {'@type': 'HowToStep', name: 'テキスト入力欄でテストする', text: 'メモやテキストエディットをクリックし、マウスボタンを押したまま話して離すと Typeless がテキストを挿入します。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# マウスボタンで Typeless を起動する

**Typeless** は既定で **Fn (Globe) キー** の長押しをプッシュトゥトーク音声入力に使いますが、作業中に `Fn` キーへ手を伸ばすのは手間がかかり、外付けキーボードやマクロツールの多くは本物の macOS `Fn` フラグを送信できません。LinguaX の **Modifier Hold** なら、本物の `Fn` 長押しをそのままマウスのサイドボタンへ載せられます — 押して話し、離してテキスト入力です。

## 4ステップの簡単セットアップ

### 1. macOS による Globe キーの横取りを止める

既定では macOS が Globe / Fn キーを **絵文字と記号を表示** や **入力ソースを変更** に割り当てており、Typeless が安定して受け取れないことがあります。

1. **システム設定 → キーボード** を開きます。
2. **🌐/Fn キーを押して** を探します。
3. **何もしない** に設定します。

### 2. Typeless が Fn を使う設定であることを確認する

**Typeless → Settings → Shortcuts** で、既定の **Fn** ホールドトゥトークホットキーをそのまま維持します。（後から Right Option などの左右修飾キーに変更しても、LinguaX の Modifier Hold はそのまま対応できます。）

### 3. LinguaX でマウスボタンを割り当てる

1. **General → Permissions** で **Accessibility** と **Input Monitoring** が **Granted** になっていることを確認します（macOS 27.3 以降の場合は[macOS 27.3 の注意点](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照）。
2. 左サイドバーで **Mouse** を開き、空いているサイドボタンまたはサムボタン（`S1`、`S2`、`T` など）を選びます。
3. **BUTTON PRESS** にある **Modifier Hold** 行をクリックします。
4. **ACTION** ドロップダウンから **Fn** を選び、**Save** をクリックします。

<ThemedImage
  alt={"Fn と左右修飾キーの選択肢を表示した LinguaX Mouse ワークスペースの Modifier Hold アクション選択メニュー"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note ボタン単位で排他動作
押下・解放の遅延をゼロにするため、**Modifier Hold** はそのボタンを排他利用します。保存すると、そのボタンに以前割り当てられていたジェスチャーは置き換わります。
:::

### 4. 動作テスト

メモなどのテキスト入力欄をクリックし、マウスボタンを **押したまま** 話して **離します**。カーソル位置に Typeless が整形したテキストを挿入します。

## トグル方式がお好みですか？ Typeless ハンズフリーモードを使う

長文を話すときにボタンを押し続けるのが疲れる場合は、Typeless のハンズフリーモード（既定は **`Fn + Space`** — 1回押して開始、もう1回押して終了）が便利です。

1. LinguaX の **Mouse** で対象のサイドボタンを選択します。
2. **Click** 行をクリックし、**Keyboard Shortcut** を選びます。
3. **`Fn + Space`** を記録し（LinguaX のショートカット記録は `Fn` の組み合わせをネイティブ認識します）、**Save** をクリックします。

同じ手順で、**Translate**（`Fn + Left Shift`）や **Ask AI**（`⌘ + ⇧ + A`）など他の Typeless ショートカットも割り当てられます。

## トラブルシューティング

- **ボタンを長押ししても Typeless が起動しない：** ステップ 1 の macOS **🌐/Fn キーを押して** が **何もしない** になっているか確認し、LinguaX に **Accessibility** と **Input Monitoring** が付与されていること、および **Mouse → Test Gestures** でボタンが反応することを確認してください。
- **録音は始まるがテキストが挿入されない：** macOS のシステム設定で Typeless 自身の **マイク** と **アクセシビリティ／入力監視** 権限を確認してください。
- **別のマウスツールがボタンを奪っている：** LinguaX だけがそのボタンを処理するよう[他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を確認してください。

## よくある質問

### Typeless をマウスボタンで起動できますか？

はい。Typeless の既定のホールドトゥトークキーは **Fn (Globe)** であり、LinguaX の **Modifier Hold** はマウスボタンを押している間だけ本物の `Fn` 修飾キーを押し続けます。

### Fn を押しても Typeless が反応しなくなるのはなぜですか？

macOS が既定で Globe キーを絵文字ピッカーや入力ソース切り替えに使用しているためです。**システム設定 → キーボード → 🌐/Fn キーを押して** を **何もしない** に変更してください。

### Typeless のハンズフリーモードにも対応しますか？

はい。**Click** ジェスチャーに **Keyboard Shortcut** を割り当て、`Fn + Space` を記録するだけです。

### Logitech マウスが必要ですか？

いいえ。空いているサイドボタンがある任意の USB / Bluetooth マウスで動作します。

## はじめる

LinguaX はアカウント登録・行動テレメトリなしの **30日間無料トライアル** で試せます。ワークフローに合えば **3台まで使える $9.9 一括払い**（サブスクリプションなし）で購入できます。

**[LinguaX をダウンロード](/download)** して、30日間無料で Typeless トリガーをマウスボタンに設定しましょう。

## 関連ドキュメント

- [Mac のプッシュトゥトーク音声入力](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Wispr Flow ＆ superwhisper のホットキー設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [Mac 向けおすすめプッシュトゥトークアプリ](/docs/push-to-talk/best-push-to-talk-app-mac)
- [マウスボタンで macOS 音声入力を起動する](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [ボタン・サイドボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)
