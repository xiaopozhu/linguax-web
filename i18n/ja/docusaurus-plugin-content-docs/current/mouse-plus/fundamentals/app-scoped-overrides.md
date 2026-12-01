---
title: "アプリ別上書き設定"
description: "LinguaXでアプリごとのSmooth Scrollオン/オフやボタンジェスチャーを上書きする方法と、Global・デバイス別・アプリ別の適用範囲一覧を解説します。"
image: /img/linguax-mouse-settings.png
keywords:
  - アプリ別 マウス設定 Mac
  - アプリごと マウス割り当て macOS
  - アプリ別 スムーズスクロール Mac
  - マウスルール アプリ別
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# アプリ別上書き設定

1つのマウス設定がすべてのアプリに最適とは限りません。Safari で心地よいスムーズスクロールが Xcode や 3D ビューポートでは繊細さを欠くこともあれば、ブラウザで「戻る／進む」にしているサイドボタンを Figma 内では「全体表示」や「UI 切り替え」にしたい場面もあります。

**アプリ別上書き設定（App-Scoped Overrides）** を使えば、整った **Global** 基準設定を保ったまま、挙動を変えたい特定アプリだけを上書きできます。

## スコープ一覧：Global vs デバイス別 vs アプリ別

どの設定がどのスコープに属するか把握しておくと、迷わず構成できます。

| 設定項目 | Global | デバイス別 | アプリ別（`APP SCOPE`） |
| --- | :---: | :---: | :---: |
| **Smooth Scroll オン／オフ** | 既定値 | — | **対応（アプリごとに上書き可）** |
| **ボタン＆ジェスチャー割り当て**（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、4方向 `Drag`） | 既定値 | — | **対応（アプリごとに上書き可）** |
| **Smooth Scroll スライダー**（`Min Step`、`Speed Gain`、`Duration`） | **Global のみ** | — | — |
| **Reverse Vertical / Reverse Horizontal** | **Global のみ** | — | — |
| **Pointer Speed** | — | **デバイス別** | — |
| **Logitech ハードウェア DPI** | — | **デバイス別** | — |

```mermaid
flowchart TD
    E["マウスイベント発生"] --> F["最前面アプリのバンドル ID を検出"]
    F --> M{"このアプリ用の<br/>上書き設定がある？"}
    M -- はい --> AS["アプリ別の Smooth Scroll オン/オフ<br/>およびボタンジェスチャーを適用"]
    M -- いいえ --> G["Global 基準設定を適用"]
    AS --> D["アプリへ配信"]
    G --> D
```

<ThemedImage
  alt={"ボタンジェスチャー一覧の上部に Global と個別アプリアイコンが並ぶ APP SCOPE バーを表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## アプリ別上書きを追加する手順

1. 左サイドバーで **Mouse** を開き、マウス図から対象のボタンスロットを選択します。
2. 中央カラムの **APP SCOPE** で、カスタマイズしたいアプリのアイコンをクリックします（起動中のアプリは起動・終了に応じて自動表示されます）。
3. 次のどちらか、または両方を設定します。
   - **Smooth Scroll オン／オフ：** 右側の **SMOOTH SCROLL → Enabled** を切り替えて、そのアプリだけスムーズスクロールを有効／無効にします。
   - **ジェスチャー：** そのアプリ用に任意のジェスチャー行（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、`Drag Up / Down / Left / Right`）を編集します。
4. ほかのアプリには触れずにそのままにしておけば、自動的に **Global** 設定を引き継ぎます。

## 効果の高いアプリ別上書きアイデア

| 対象アプリ | おすすめの上書き設定 | メリット |
| --- | --- | --- |
| **Xcode / VS Code / Terminal** | Smooth Scroll **オフ**、`S2 · Long Press` → **Open Terminal Here** | ブラウザの滑らかさを保ちつつ、コードやログは1行ずつ精密にスクロール |
| **Figma / Illustrator** | `S1 · Click` → `⇧1`（全体表示）、`S2 · Click` → `⌘\`（UI 切り替え） | ブラウザの戻る／進むをキャンバス操作に置き換え |
| **リモートデスクトップ／ゲーム**（Parsec、Moonlight、Steam） | Smooth Scroll **オフ**、サイドボタンのカスタム上書きをクリア | 生のホイール入力と素のサイドボタンをそのまま送信 |

上書きは最小限かつ目的を絞るのがポイントです。しっかり組んだ Global 基準設定の上に2〜3個の的確な上書きを載せるほうが、大量のルールを管理するよりずっと覚えやすくなります。

## 関連ドキュメント

- [ルールと優先順位](/docs/concepts/rules-and-priority)
- [スムーズスクロール](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [ジェスチャー割り当て](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse 概要](/docs/mouse-plus/overview)
