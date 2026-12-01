---
title: "ジェスチャー割り当て"
description: "macOSのマウスボタンにクリック、ダブルクリック、0.5秒長押し、4方向ドラッグ（Release / Threshold / Interval）、Modifier Holdを割り当てる方法を解説します。"
image: /img/linguax-mouse.png
keywords:
  - マウス ジェスチャー 割り当て Mac
  - マウス スワイプ ジェスチャー macOS
  - マウスボタン 長押し Mac
  - 方向ドラッグ マウス ジェスチャー
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# ジェスチャー割り当て

1つのマウスボタンに最大7種類の異なるアクションを、ごちゃつかせることなく割り当てられます。LinguaX の **Mouse** ワークスペースでは、各ボタンスロットに **Button Press** ジェスチャー（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`）と、4方向の **Directional Drag** ジェスチャー（`Drag Up`、`Drag Down`、`Drag Left`、`Drag Right`）が用意されています。

## 1つのボタンでジェスチャーが判定される仕組み

LinguaX は最初に **Modifier Hold** を評価します。そのボタンに割り当てられていれば押した瞬間に遅延なく修飾キーが有効になります。それ以外の場合は、短いタップ、静止した長押し（0.5秒）、方向移動を明確に区別します。

```mermaid
flowchart TD
    P["ボタン押下"] --> MH{"このスロットに<br/>Modifier Hold を設定済み？"}
    MH -- はい --> MHF["即座に修飾キーを入力<br/>ボタンを離した瞬間に解放"]
    MH -- いいえ --> MV{"押したままドラッグしきい値を<br/>超えて移動した？"}
    MV -- はい --> DR["Directional Drag<br/>上 / 下 / 左 / 右"]
    MV -- いいえ --> HD{"動かさずに 0.5 秒以上<br/>押し続けた？"}
    HD -- はい --> LP["Long Press アクション"]
    HD -- いいえ --> DC{"ダブルクリック間隔内に<br/>2回押した？"}
    DC -- はい --> DCK["Double-Click アクション"]
    DC -- いいえ --> CK["Click アクション"]
```

<ThemedImage
  alt={"Side 2 の Button Press ジェスチャー（Click、Double-Click、Long Press、Modifier Hold）と Directional Drag 行を表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## ジェスチャーの種類

- **Click** — すばやい単発の押下と解放。
- **Double-Click** — macOS のダブルクリック判定間隔内での2回押し。
- **Long Press** — 動かさずに **0.5秒** 長押しして第2アクションを実行。`Thumb`（`T`）スロットでの長押しには、認識済みの Logitech HID++ 接続が必要です。
- **Directional Drag（`Drag Up` / `Drag Down` / `Drag Left` / `Drag Right`）** — ボタンを押しながらマウスを4方向のいずれかへ動かします。画面上のモードインジケーターでアクティブなドラッグ状態を確認できます。
- **Modifier Hold** — ボタンを押している間だけ **Fn (Globe)** または選択した **左右** `Command`、`Control`、`Shift`、`Option` キーを押し続けます。`Modifier Hold` を保存すると同じボタン上の他ジェスチャーは置き換えられ、押下・解放のタイミングが即応になります。

:::note ホイールチルトおよびサムホイールスロット（`WL` / `WR`）
`WL` と `WR` スロットは **Click** のみに対応します。未割り当ての場合、チルトホイールを倒し続けるとその方向へ滑らかに連続スクロールします。
:::

## 方向ドラッグのトリガーモード

方向ドラッグには3種類のトリガーモードがあり、アクションの性質に合わせて操作感を選べます。

| トリガーモード | 発火タイミング | 向いているアクション |
| --- | --- | --- |
| **Release** | 方向へドラッグしたあとボタンを離したときに1回実行 | 単発の離散アクション：**Mission Control**、**Show Desktop**、**Switch Space Left / Right**、**Lock Screen** |
| **Threshold** | ドラッグ距離がしきい値を超えた瞬間に即実行（離す必要なし） | 即座の応答が心地よい素早い移動（タブや Space の切り替えなど） |
| **Interval** | しきい値を超えたまま押し続けると一定間隔で繰り返し実行 | 段階的な調整：**Volume Up / Down**、連続した **Next / Previous Tab**、段階ズーム |

## 実践例：1つのボタンに4つのジェスチャーをすっきり重ねる

誤爆を防ぎつつ覚えやすくするコツは、クリックに高頻度の移動操作を置き、ドラッグに空間的な操作を割り当てることです。

| `S2` のジェスチャー | アクション | 直感的なイメージ |
| --- | --- | --- |
| `S2 · Click` | **Forward**（または **Back**） | 日常の瞬間タップ |
| `S2 · Long Press`（0.5秒） | **Copy File Path** または **Mission Control** | 手を動かさず意識的に長押し |
| `S2 · Drag Left` | **Switch Space Left**（Release） | デスクトップを左へ押し出す |
| `S2 · Drag Right` | **Switch Space Right**（Release） | デスクトップを右へ押し出す |

遅延ゼロのプッシュトゥトークや片手 `⌘`-クリックを使いたい場合は、**Modifier Hold** を専用ボタン（例：`S1` または `T`）に独立させておくと快適です。

## サイドボタンスクロールと Trackpad Zoom

- **Trackpad Zoom：** 任意のマウスボタンに **Gestures & Scrolling → Trackpad Zoom** を割り当てると、そのボタンを押しながらホイールを回すだけでブラウザ・PDF・デザインキャンバスを滑らかにズームできます。
- **サイドボタンスクロール：** 対応 Logitech マウス（**Logi Lift** など）では、設定したサイドボタンを押しながらホイールを回すことで滑らかな横スクロールやズームが行えます。

## Test Gestures で確認する

複数ジェスチャーを割り当てたボタンを調整したら、**Mouse** ワークスペース左カラムの **Test Gestures** を使い、本番アプリで使う前に 0.5 秒長押しやドラッグ方向の感触を確かめておくと安心です。

## 関連ドキュメント

- [ボタン・サイドボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)
- [アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Mac のプッシュトゥトーク音声入力](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
