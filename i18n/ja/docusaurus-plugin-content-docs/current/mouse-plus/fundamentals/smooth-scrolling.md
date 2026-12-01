---
title: "スムーズスクロール"
description: "macOSでカクつくサードパーティ製マウスのスクロールを、Min Step・Speed Gain・Duration、修飾キー一時解除、縦横反転スイッチで滑らかに調整します。"
image: /img/linguax-smooth-scroll.jpg
keywords:
  - スムーズスクロール Mac
  - マウス スクロール カクつく macOS
  - マウス スクロール 滑らか Mac
  - マウス スクロール方向 反転 Mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# スムーズスクロール

サードパーティ製マウスの多くは、macOS 上で1ノッチごとに数行ずつ飛び跳ねる粗いスクロールイベントを送信するため、トラックパッドのような滑らかな動きになりません。LinguaX は離散的なマウスホイール入力をフックし、**Mouse → Pointer & Scroll → SMOOTH SCROLL** で減衰カーブに沿って補間します。

## 処理パイプラインの仕組み

スムーズスクロールは **マウスホイールのみ** に適用されます。内蔵および外付け Apple Trackpad の連続スクロールイベントはそのまま通過し、修飾キー（`⌘`、`⌥`、`⌃`、`⇧`、`Fn`）のいずれかを押している間は一時的に補間をバイパスするため、`⌘ + スクロール` によるズームや修飾スクロールの精度が損なわれません。

```mermaid
flowchart TD
    W["マウスホイールの1ノッチ"] --> C{"修飾キー押下中？<br/>⌘ ⌥ ⌃ ⇧ Fn"}
    C -- はい --> BP["生イベントをそのまま通過<br/>ズームや修飾スクロールの精度を維持"]
    C -- いいえ --> S{"アクティブアプリで<br/>Smooth Scroll が有効？"}
    S -- いいえ --> BP
    S -- はい --> I["減衰カーブで補間<br/>Min Step・Speed Gain・Duration"]
    I --> APP["アプリが滑らかなスクロールを受信"]
    BP --> APP
```

<ThemedImage
  alt={"Smooth Scroll Enabled トグル、Min Step、Speed Gain、Duration スライダー、Reverse Vertical / Reverse Horizontal トグルを表示した LinguaX Pointer & Scroll パネル"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## 3つのグローバル調整パラメータ

スムーズスクロールが有効なすべてのアプリに対して、3つのグローバルスライダーがスクロール曲線を決定します。

| パラメータ | 範囲 | 既定値 | 調整される内容 |
| --- | :---: | :---: | --- |
| **Min Step** | `1.0` – `100.0` | `33.6` | 1ノッチあたりの最小スクロール距離。1行ずつの細かな制御には低くし、1目盛りの移動が小さすぎると感じたら上げます。 |
| **Speed Gain** | `1.0` – `10.0` | `2.70` | 全体の移動量倍率。長いドキュメントを速く移動したい場合は上げ、止めて読みやすくしたい場合は下げます。 |
| **Duration** | `1.0` – `5.0` | `4.35` | 慣性（減速の余韻）の長さ。高いほどトラックパッドのフリックに近く、低いほど余韻を抑えてピタッと止まります。 |

**Pointer & Scroll** 下部の **ACTIONS** にある **Reset Defaults** をクリックすれば、いつでも既定値に戻せます。

### 実用的な初期プリセット例

一度に1つずつスライダーを動かし、メインのブラウザとエディタで数分間試しながら調整するのがコツです。

| 感触プロファイル | Min Step | Speed Gain | Duration | 向いている用途 |
| --- | :---: | :---: | :---: | --- |
| **バランス（既定）** | `33.6` | `2.70` | `4.35` | 一般的なブラウジング、ドキュメント閲覧、複合ワークフロー |
| **きびきび精密（コーディング）** | `24.0` – `30.0` | `2.0` – `2.4` | `2.5` – `3.2` | オーバーシュートを避けたいコードエディタ、ターミナル、高密度テーブル |
| **トラックパッド風（長文閲覧）** | `35.0` – `45.0` | `2.8` – `3.6` | `4.2` – `4.8` | 長文記事、PDF、Slack スレッド、ノッチ感の強いオフィス用ホイール |

## スクロール方向の反転（マウスのみ）

**Pointer & Scroll → GLOBAL SCROLL** にある2つの独立したグローバルスイッチにより、トラックパッド側の macOS「ナチュラルスクロール」設定に影響を与えずにマウスだけのスクロール方向を反転できます。

- **Reverse Vertical** — 上下マウスホイールの方向を全体で反転します。
- **Reverse Horizontal** — 横スクロール（ホイールチルトおよびサムホイール）の左右方向を独立して反転します。

macOS 標準設定との詳しい違いは[マウスだけスクロール方向を反転する方法](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)をご覧ください。

## 横スクロール、ホイールチルト、サイドボタンスクロール

- **サムホイール＆ホイールチルト（`WL` / `WR`）：** 対応する Logitech マウスでは、サムホイールおよびチルトホイールでの横スクロールも滑らかに動作します。チルト方向にカスタムアクションを割り当てていない場合、倒し続けるとスムーズに連続スクロールします。
- **割り当てによる横スクロール：** 任意のボタンやジェスチャーに **Gestures & Scrolling → Scroll Left** / **Scroll Right** を割り当てることもできます。
- **サイドボタンスクロール＆Trackpad Zoom：** 対応 Logitech マウス（Lift など）では設定したサイドボタンを押しながらホイールを回して滑らかなスクロールやズームが行えます。任意のマウスでも **Gestures & Scrolling → Trackpad Zoom** を割り当てれば、そのボタンを押しながらホイール操作でズームできます。

## アプリ別の上書き

アプリごとに上書きできるのは **Smooth Scroll のオン／オフ** のみです（**Mouse** ワークスペースの **APP SCOPE** から設定）。**Min Step**、**Speed Gain**、**Duration**、および **Reverse Vertical / Reverse Horizontal** はグローバル専用です。詳しくは[アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)を参照してください。

## 関連ドキュメント

- [macOS でカクつくマウススクロールを直す方法](/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos)
- [マウスだけスクロール方向を反転する方法](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
- [アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [スクロールテストツール](/tools/mouse-scroll-test)
