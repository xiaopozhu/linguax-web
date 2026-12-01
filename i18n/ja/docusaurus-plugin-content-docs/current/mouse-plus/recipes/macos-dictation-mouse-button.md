---
title: "マウスボタンで macOS 音声入力を起動する"
description: "LinguaXのModifier HoldでマウスボタンにFn (Globe)を割り当て、macOS標準の音声入力や音声アプリのプッシュトゥトークを任意のマウスから操作します。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - macOS 音声入力 マウスボタン
  - Mac 音声入力 起動 マウス
  - Globe キー 音声入力 Mac
  - Fn 音声入力 ショートカット Mac
  - ディクテーション マウス Mac
  - 音声入力 ホットキー Mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'マウスボタンで macOS 音声入力を起動する方法',
  description: 'LinguaX の Modifier Hold を使ってマウスのサイドボタンに Fn (Globe) を割り当て、macOS 音声入力や長押し型音声入力アプリをマウスから操作する手順です。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: 'LinguaX の Mouse ワークスペースを開く', text: 'LinguaX を起動し、Accessibility と Input Monitoring が許可されていることを確認して左サイドバーの Mouse を開きます。'},
    {'@type': 'HowToStep', name: '専用のサイドボタンまたはサムボタンを選ぶ', text: 'Modifier Hold はボタンを排他利用するため、他のジェスチャーに使っていないボタンスロットを選択します。'},
    {'@type': 'HowToStep', name: 'Modifier Hold に Fn を割り当てる', text: 'Modifier Hold ジェスチャー行をクリックし、ドロップダウンから Fn を選んで Save をクリックします。'},
    {'@type': 'HowToStep', name: 'macOS 音声入力のショートカットを設定する', text: 'システム設定 → キーボード → 音声入力を開き、音声入力をオンにして Globe / Fn 系ショートカット（Globe キーを2回押す など）を選択します。'},
    {'@type': 'HowToStep', name: 'テキスト入力欄でテストする', text: 'メモやテキストエディットをクリックし、割り当てたマウスボタンで音声入力を起動します（2回押し設定ならダブルクリック。Typeless などの長押し型アプリでは押しっぱなしで使用）。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# マウスボタンで macOS 音声入力を起動する

文章の途中でキーボード隅の **Globe（`Fn`）** キーへ手を伸ばすと、姿勢も集中力も途切れがちです。LinguaX の **Modifier Hold** を使えば、空いているマウスのサイドボタンやサムボタンを専用の **Fn (Globe)** キーとして使え、macOS 標準の **音声入力** にも長押し型の音声入力アプリにもそのまま対応できます。

## トグル型音声入力と長押し型（Hold-to-Talk）アプリの違い

マウスボタンに **Modifier Hold → Fn** を割り当てると、ボタンを押している間だけ macOS の本物の `Fn / Globe` 修飾フラグが送信されます。

```mermaid
flowchart TD
    P["Modifier Hold → Fn を割り当てた<br/>マウスボタン"] --> T{"使う音声ツールは？"}
    T -- macOS 標準の音声入力<br/>トグル方式 --> D1["macOS 音声入力ショートカットに合わせる<br/>例：Globe 2回押し設定ならボタンを2回押す"]
    T -- 長押し型音声入力アプリ<br/>Typeless / Wispr Flow / superwhisper --> D2["ボタンを押している間だけ発話<br/>離した瞬間に録音停止して入力"]
```

- **macOS 標準の音声入力** は **トグル方式** です。macOS バージョンにもよりますが、Globe ショートカットは通常 **Globe キーを2回押す**（割り当てたマウスボタンを2回押して開始、もう一度押して終了）になります。
- **長押し型アプリ**（Typeless、Wispr Flow、superwhisper など）は修飾キーの長押しを監視するため、マウスボタンを押したまま話し、離した瞬間に録音を停止します。

<ThemedImage
  alt={"Side 1 の Modifier Hold アクション選択メニューに Fn と左右の Command、Control、Shift、Option を表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

## ステップ 1：LinguaX でマウスボタンを割り当てる

1. **General → Permissions** で **Accessibility** と **Input Monitoring** が許可されていることを確認します（macOS 27.3 以降の場合は[macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照）。
2. 左サイドバーで **Mouse** を開き、空いているボタンスロット（`S1`、`S2`、`T` など）をクリックします。
3. **BUTTON PRESS** にある **Modifier Hold** 行をクリックします。
4. **ACTION** ドロップダウンから **Fn** を選び、**Save** をクリックします。

:::note ボタン単位で排他動作
押下・解放の遅延をゼロにするため、**Modifier Hold** はそのボタンを排他利用します。保存すると、そのボタンに以前割り当てられていた他ジェスチャーは置き換わります。
:::

## ステップ 2：macOS 音声入力を有効にする

1. **システム設定 → キーボード → 音声入力** を開き、**音声入力** をオンにします。
2. **ショートカット** で **🌐（Globe）キーを2回押す**（またはお使いの macOS バージョンで選べる Globe / Fn ショートカット）を選びます。
3. メモなどのテキスト入力欄をクリックし、設定したショートカットに合わせてマウスボタンを押し、話してからもう一度押して終了します。

## 真の「押している間だけ話す」音声入力を使いたい場合

macOS 標準の音声入力はオン／オフのトグル方式のみです。サイドボタンを押している間だけ話し、離すと自動で文章を貼り付ける **長押し式プッシュトゥトーク** を使いたい場合は、専用の音声入力アプリと組み合わせてください。

- **Typeless（既定で `Fn` を使用）：** [マウスボタンで Typeless を起動する](/docs/push-to-talk/typeless-mouse-button-mac)をご覧ください。
- **Wispr Flow / superwhisper（`Fn` または `Right Option` などの左右修飾キーを使用）：** LinguaX の Modifier Hold は左右区別付きの **Left / Right Command・Control・Shift・Option** にも対応しているため、`Fn` でも任意の修飾キーでもそのまま合わせられます。詳しくは[Wispr Flow ＆ superwhisper のホットキー設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)をご覧ください。

## うまく動かないときのクイックチェック

- **ボタンを押しても何も起きない：** **General → Permissions** で **Accessibility** と **Input Monitoring** が両方 **Granted** になっているか確認し、**Mouse → Test Gestures** で反応を確かめます。
- **Globe キーで音声入力ではなく絵文字ピッカーが開く：** **システム設定 → キーボード** で **🌐キーを押して** を **何もしない** に変更すると、単発の Globe 押下が macOS に奪われなくなります。
- **他のマウスツールがボタンを奪っている：** [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を確認してください。

## はじめる

LinguaX はアカウント登録・行動テレメトリなしの **30日間無料トライアル** で試せます。気に入れば **3台まで使える $9.9 一括払い**（サブスクリプションなし）で購入できます。

**[LinguaX をダウンロード](/download)** して、30日間無料でマウスから macOS 音声入力を起動しましょう。

## 関連ドキュメント

- [Mac のプッシュトゥトーク音声入力](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [マウスボタンで Typeless を起動する](/docs/push-to-talk/typeless-mouse-button-mac)
- [Mac 向けおすすめプッシュトゥトークアプリ](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Wispr Flow ＆ superwhisper のホットキー設定](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [ボタン・サイドボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)
