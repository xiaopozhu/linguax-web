---
title: "Mac のプッシュトゥトーク音声入力"
description: "LinguaXのModifier Hold（Fnや左右修飾キー）でマウスのサイドボタンをプッシュトゥトーク化。macOS音声入力・Typeless・Wispr Flowに対応します。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - プッシュトゥトーク Mac
  - プッシュトゥトーク 音声入力 Mac
  - マウスボタン プッシュトゥトーク
  - Fn 長押し 音声入力 Mac
  - macOS 音声入力 ホットキー マウス
  - 音声入力 プッシュトゥトーク macOS
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'macOS 標準の音声入力以外の音声アプリでも使えますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。Typeless、Wispr Flow、superwhisper、MacWhisper、macOS 音声入力など、Fn (Globe) で起動する音声ツールは Modifier Hold を Fn にするだけでそのまま動作します。LinguaX の Modifier Hold は左右区別付きの Command・Control・Shift・Option にも対応しているため、単一の修飾キーをプッシュトゥトークに使うアプリでも動作します。'}},
    {'@type': 'Question', name: 'Logitech のマウスが必要ですか？', acceptedAnswer: {'@type': 'Answer', text: 'いいえ。空きサイドボタンがある任意の USB / Bluetooth マウスで動作します。認識済みの23モデル（Logitech MX Master、MX Anywhere、G502、M720、Lift など）ではインタラクティブなボタン図が表示されますが、Modifier Hold 自体はメーカーを問わず利用できます。'}},
    {'@type': 'Question', name: 'スリープ復帰後も割り当ては維持されますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。スリープ復帰後に Bluetooth マウスは自動再接続され、LinguaX も入力サービスをリフレッシュするため、アプリを再起動せずプッシュトゥトークボタンを使い続けられます。'}},
    {'@type': 'Question', name: 'Option + Space のような修飾キー以外のショートカットを使う音声アプリではどうなりますか？', acceptedAnswer: {'@type': 'Answer', text: 'Modifier Hold が対応するのは修飾キー（Fn および左右の Command・Control・Shift・Option）です。Option + Space や Fn + Space などの組み合わせを使う場合は、代わりに Click ジェスチャーへ Keyboard Shortcut を割り当ててください。Keyboard Shortcut は単発トリガー（トグル方式に最適）を送信します。'}},
    {'@type': 'Question', name: 'LinguaX の価格はいくらですか？', acceptedAnswer: {'@type': 'Answer', text: 'アカウント登録不要の30日間全機能無料トライアルがあり、その後は3台まで使える $9.9 一括払いの Lifetime ライセンスです（サブスクリプションはありません）。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'macOS でマウスボタンを使ったプッシュトゥトーク音声入力を設定する方法',
  description: 'LinguaX の Modifier Hold でマウスサイドボタンに Fn (Globe) を割り当て、音声ツールのホットキーを Fn に合わせる手順です。押して話し、離して終了できます。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: 'macOS の権限を許可する', text: 'LinguaX の General → Permissions を開き、Accessibility と Input Monitoring が Granted であることを確認します。'},
    {'@type': 'HowToStep', name: 'Mouse を開いて空きボタンを選ぶ', text: '左サイドバーで Mouse を開き、普段のクリックやスクロールに使っていないサイドボタンまたはサムボタンを選択します。'},
    {'@type': 'HowToStep', name: 'Modifier Hold → Fn を割り当てる', text: 'Modifier Hold ジェスチャー行をクリックし、ドロップダウンから Fn を選んで Save をクリックします。'},
    {'@type': 'HowToStep', name: '音声ツールのホットキーを合わせる', text: '音声アプリ（Typeless、Wispr Flow、superwhisper、MacWhisper）または macOS 音声入力のトリガーを Fn (Globe) に設定します。'},
    {'@type': 'HowToStep', name: 'テキスト入力欄でテストする', text: 'メモやテキストエディットをクリックし、マウスボタンを押したまま話して、離すと停止することを確認します。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Mac のプッシュトゥトーク音声入力

親指でボタンを押している間だけ話し、離した瞬間に文字が入力される **プッシュトゥトーク音声入力** は、オン／オフ状態を意識する必要がなく、キーボードの **Fn (Globe)** キーへ手を伸ばす手間もなくなります。LinguaX の **Modifier Hold** を使えば、空いているマウスサイドボタンを遅延ゼロの物理プッシュトゥトークスイッチに変えられます。

## Modifier Hold の仕組み

LinguaX 自体は音声を録音しません。お使いの音声アプリが監視している本物の macOS 修飾キーイベントを正確に送信します。

- **マウスボタンを押したままにする** → LinguaX が遅延ゼロで即座に **Fn (Globe)** を押し続けます。
- **マウスボタンを離す** → LinguaX が即座に **Fn (Globe)** を解放し、音声アプリが録音を終了してテキストを挿入します。

```mermaid
sequenceDiagram
    participant U as ユーザー
    participant M as マウスサイドボタン
    participant L as LinguaX
    participant V as 音声入力アプリ
    U->>M: ボタンを押したままにする
    M->>L: ボタン押下イベント
    L->>V: Fn (Globe) 修飾キーを押下維持
    V->>V: 録音開始
    Note over U,V: 押している間だけ話す
    U->>M: ボタンを離す
    M->>L: ボタン解放イベント
    L->>V: Fn (Globe) 修飾キーを解放
    V->>V: 録音終了＆テキスト挿入
```

## 設定手順

1. **General → Permissions** を開き、**Accessibility** と **Input Monitoring** が両方 **Granted** になっていることを確認します（macOS 27.3 以降の場合は[macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照）。
2. 左サイドバーで **Mouse** を開き、空いているサイドボタンまたはサムボタン（`S1`、`S2`、`T` など）をクリックします。
3. **BUTTON PRESS** にある **Modifier Hold** 行をクリックします。
4. **ACTION** ドロップダウンから **Fn** を選択し、**Save** をクリックします。

<ThemedImage
  alt={"Side 1 の Modifier Hold アクション選択メニューに Fn と左右の Command、Control、Shift、Option を表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note ボタン単位で排他動作
押下・解放の遅延をなくすため、**Modifier Hold** はそのボタンを排他利用します。保存すると、同じボタンに以前設定されていた他ジェスチャーは置き換わります。
:::

## 音声ツール側のトリガーを合わせる

通常のタイピングショートカットと衝突しにくいため、音声入力用途には **Fn (Globe)** を選ぶのがおすすめです。

- **Typeless：** 既定で **Fn** を使用します — [マウスボタンで Typeless を起動する](/docs/push-to-talk/typeless-mouse-button-mac)を参照してください。
- **Wispr Flow / superwhisper / MacWhisper：** 長押しトリガーを **Fn (Globe)** に設定します（**Right Option** などの専用修飾キーを好む場合は、LinguaX の Modifier Hold ドロップダウンで対応する左右修飾キーを選んでください）。詳しくは[Wispr Flow ＆ superwhisper のホットキー設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)をご覧ください。
- **macOS 標準の音声入力：** 長押しではなくトグル方式で動作します — [マウスボタンで macOS 音声入力を起動する](/docs/mouse-plus/recipes/macos-dictation-mouse-button)を参照してください。

:::tip macOS に Globe キーを横取りされないようにする
Fn を押したときに音声アプリではなく絵文字ピッカーや入力ソース切り替えが開いてしまう場合は、**システム設定 → キーボード** で **🌐キーを押して** を **何もしない** に変更してください。
:::

## うまく動かないときのクイックチェック

- **ボタンを押しても録音が開始されない：** **General → Permissions** で **Accessibility** と **Input Monitoring** が両方 **Granted** になっているか確認し、**Mouse → Test Gestures** でボタン反応を確認します。
- **メモでは動くが別のアプリで動かない：** 音声アプリ自身の **マイク** および **アクセシビリティ／入力監視** 権限が許可されているか確認してください。
- **以前のアクションが発動してしまう：** 別のマウスユーティリティ（Logi Options+、BetterMouse、Karabiner など）が同じボタンをフックしていないか、[他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を確認してください。

## よくある質問

### macOS 標準の音声入力以外の音声アプリでも使えますか？

はい。**Fn (Globe)** で起動する音声ツール（Typeless、Wispr Flow、superwhisper、MacWhisper、macOS 音声入力）はそのまま動作します。LinguaX の Modifier Hold は左右区別付きの Command・Control・Shift・Option にも対応しているため、単一の修飾キーをトリガーに設定しているアプリでも利用できます。

### Option + Space のような修飾キー以外のショートカットを使う音声アプリではどうなりますか？

**Modifier Hold** が対応するのは修飾キー（`Fn` および左右 `⌘ ⌥ ⌃ ⇧`）であり、文字キーやスペースキーは対象外です。`⌥ + Space` や `Fn + Space` のような複数キーの組み合わせを使う場合は、通常の **Click** ジェスチャーに **Keyboard Shortcut** を割り当ててください。長押しではなく単発トリガーを送信するため、**トグル方式**（1回クリックで開始、もう1回クリックで停止）に最適です。

### Logitech のマウスが必要ですか？

いいえ。空いているサイドボタンがある任意の USB / Bluetooth マウスで動作します。

### スリープ復帰後も割り当ては維持されますか？

はい。スリープ復帰後に Bluetooth デバイスと LinguaX の入力サービスが自動で回復するため、再起動は不要です。

## はじめる

LinguaX はアカウント登録・行動テレメトリなしの **30日間無料トライアル** で試せます。ワークフローに合えば **3台まで使える $9.9 一括払い**（サブスクリプションなし）で購入できます。

**[LinguaX をダウンロード](/download)** して、30日間無料でマウスボタンのプッシュトゥトークをお試しください。

## 関連ドキュメント

- [マウスボタンで Typeless を起動する](/docs/push-to-talk/typeless-mouse-button-mac)
- [Mac 向けおすすめプッシュトゥトークアプリ](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Wispr Flow ＆ superwhisper のホットキー設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [マウスボタンで macOS 音声入力を起動する](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [ボタン・サイドボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)
- 関連ブログ：[Push-to-Talk on Mac With a Mouse Button](/blog/push-to-talk-on-mac-with-a-mouse)
