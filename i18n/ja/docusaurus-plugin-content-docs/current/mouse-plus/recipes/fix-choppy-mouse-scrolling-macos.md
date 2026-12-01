---
title: "Mac でカクつくマウススクロールを直す"
description: "macOSでカクつくサードパーティ製マウスのスクロールをLinguaXで改善。Min Step・Speed Gain・Durationの調整、アプリ別オン/オフ、修飾キー一時解除を解説します。"
image: /img/linguax-smooth-scroll.jpg
keywords:
  - Mac マウス スクロール カクつく
  - macOS スムーズスクロール サードパーティマウス
  - マウス スクロール ガクガク 解決 Mac
  - Logitech マウス スクロール カクつき Mac
  - 非Appleマウス スムーズスクロール Mac
---

import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'macOS でカクつくマウススクロールを直す方法',
  description: 'LinguaX を使って任意のサードパーティ製ホイールマウスでスムーズスクロールを有効にし、Min Step・Speed Gain・Duration を1つずつ調整する手順です。',
  totalTime: 'PT5M',
  step: [
    {'@type': 'HowToStep', name: 'LinguaX をインストールして権限を許可する', text: '約10MBのネイティブMacアプリ LinguaX をインストールし、General → Permissions で Accessibility と Input Monitoring を許可します。'},
    {'@type': 'HowToStep', name: 'Mouse → Pointer & Scroll で Smooth Scroll を有効にする', text: 'Mouse ワークスペースを開き、スライダーを触る前にまず SMOOTH SCROLL → Enabled をオンにします。'},
    {'@type': 'HowToStep', name: 'ブラウザ・エディタ・PDF で既定値を試す', text: 'ブラウザ、コードエディタ、PDF やドキュメントビューアで数分間スクロールし、既定値（33.6 / 2.70 / 4.35）の感触を確認します。'},
    {'@type': 'HowToStep', name: 'スライダーを1つずつ調整するかアプリ別オフを設定する', text: 'Min Step、Speed Gain、Duration を1つずつ微調整します。コードエディタなど特定のアプリだけ生のスクロールを好む場合は、APP SCOPE でそのアプリのみ Smooth Scroll をオフにします。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Mac でカクつくマウススクロールを直す

サードパーティ製マウスのスクロールが macOS 上で飛ぶようにカクついても、マウス本体の故障ではありません。macOS は標準ホイールノッチを連続移動ではなく離散的な行ジャンプとして扱い、ピクセル単位の滑らかな慣性スクロールを Apple のトラックパッドと Magic Mouse 専用にしているためです。

LinguaX はマウスホイールイベントをローカルで受け取り、調整可能な減衰カーブに沿って滑らかに再生します。MacBook のトラックパッドには一切影響せず、ズーム操作のために修飾キー（`⌘`、`⌥`、`⌃`、`⇧`、`Fn`）を押している間は自動でスムーズスクロールが一時停止します。

## ステップバイステップの設定手順

1. LinguaX をインストールし、**General → Permissions** で **Accessibility** と **Input Monitoring** を許可します（macOS 27.3 以降の場合は[macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照してください）。
2. 左サイドバーで **Mouse** を開き、右側の **Pointer & Scroll → SMOOTH SCROLL** を確認します。
3. **Enabled** をオンにし、スライダーを動かす前にまず既定値（**Min Step `33.6`**、**Speed Gain `2.70`**、**Duration `4.35`**）をブラウザとエディタで試します。
4. 調整するときは **スライダーを1つずつ** 動かし、2〜3分試して違いを確かめます。いつでも **Reset Defaults** でやり直せます。

<ThemedImage
  alt={"Smooth Scroll Enabled トグル、Min Step、Speed Gain、Duration スライダー、Reverse Vertical / Reverse Horizontal を表示した LinguaX Pointer & Scroll パネル"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## ホイールタイプ別の初期プリセット目安

| マウスホイールの種類 | Min Step | Speed Gain | Duration | 向いている理由 |
| --- | :---: | :---: | :---: | --- |
| **一般的なノッチ付きオフィス／ゲーミングホイール** | `33.6`（既定） | `2.70` | `4.35` | 粗い刻みをバランスの良いトラックパッド風の滑らかさに変換 |
| **Logitech MagSpeed（ラチェットモード）** | `28.0` – `35.0` | `2.4` – `2.8` | `3.5` – `4.2` | 軽いノッチのキレを保ちながらオーバーシュートを抑制 |
| **コーディング重視（余韻少なめ）** | `24.0` – `30.0` | `2.0` – `2.4` | `2.5` – `3.2` | 狙った行でピタッと止まりやすい |

> Xcode、VS Code、リモートデスクトップクライアントなど特定の1アプリだけ1行単位のきびきびしたスクロールにしたい場合は、**Mouse → APP SCOPE** でそのアプリを選び、そのアプリだけ **Smooth Scroll** をオフにしてください。3つのスライダーはグローバル設定のまま、オン／オフだけをアプリ別に切り替えられます。

## 横スクロールとズーム

- **修飾キーでのズームは正確さを維持：** `⌘`、`⌥`、`⌃`、`⇧`、`Fn` のいずれかを押しながらスクロールすると、LinguaX は一時的に生ホイールイベントをそのまま通過させます。
- **横スクロール：** 対応 Logitech マウスのサムホイールやチルトホイールも滑らかに横スクロールします（カスタム割り当てのないチルトホイールは倒し続けると連続スクロールします）。

## それでもスクロールに違和感がある場合

```mermaid
flowchart TD
    S(["Smooth Scroll をオンにしてもまだカクつく？"]) --> Q1{"別のマウスユーティリティが起動中？<br/>Mos / LinearMouse / MMF / BetterMouse / Options+"}
    Q1 -- はい --> QT["他ツールを終了するか Input Monitoring を取り消す<br/>スクロールエンジンは1つに絞る"]
    Q1 -- いいえ --> Q2{"特定の1アプリだけ違和感がある？"}
    Q2 -- はい --> OV["APP SCOPE で対象アプリを選び<br/>Smooth Scroll をオフにする"]
    Q2 -- いいえ --> Q3{"スライダーを極端に動かしすぎた？"}
    Q3 -- はい --> RE["Reset Defaults をクリック<br/>33.6 / 2.70 / 4.35 から1つずつ調整"]
    Q3 -- いいえ --> LG["General → Support →<br/>Diagnostics Center でログを書き出す"]
```

生ホイール入力とスムーズ補間の挙動をリアルタイムで見比べたい場合は、ブラウザ上で動く[マウススクロールテスト](/tools/mouse-scroll-test)をお試しください。

## はじめる

LinguaX はアカウント登録・行動テレメトリなしの **30日間無料トライアル** で試せます。気に入れば **3台まで使える $9.9 一括払い**（サブスクリプションなし）で購入できます。

**[LinguaX をダウンロード](/download)** して、30日間無料でカクつくマウススクロールを改善しましょう。

## 関連ドキュメント

- [スムーズスクロールの基本](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [マウスだけスクロール方向を反転する](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
- [アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)
- [マウススクロールテストツール](/tools/mouse-scroll-test)
