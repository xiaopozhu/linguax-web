---
title: "デザイナー向けセットアップ"
description: "デザイン作業向けのLinguaX設定。キャンバス対応スムーズスクロール、Pointer Speed・ハードウェアDPI、ズーム／パン操作、入力ソースルールを解説します。"
keywords:
  - Mac マウス設定 デザイナー
  - デザインツール ポインタ設定 Mac
  - Figma マウス割り当て Mac
  - macOS マウス ズーム パン ショートカット
---

# デザイナー向けセットアップ

デザインツールでは、長いリファレンスやボード・仕様書を滑らかに移動できる快適さと、ピクセル単位の微調整・キャンバスズーム・単一キーのツール切り替えを確実にこなせる精度の両立が求められます。このブループリントは Figma、Sketch、Illustrator、Photoshop、Blender での作業に向けた LinguaX 設定です。

## 推奨構成の全体像

```mermaid
flowchart TD
    S(["デザイナーワークフロー"]) --> M["1. Mouse: Pointer Speed + ハードウェア DPI<br/>+ 修飾キー解除 / アプリ別オフ付き Smooth Scroll"]
    M --> G["2. キャンバス操作: Trackpad Zoom、横スクロール、<br/>Figma / Illustrator 向け APP SCOPE ショートカット"]
    G --> I["3. Input Sources: デザインツールを ASCII 固定にして<br/>単一キーショートカット V / R / T / A を守る"]
    I --> V["4. ズーム・パン・Space 切り替え・ショートカットを検証"]
```

## 1. Pointer Speed、DPI、キャンバススクロールを整える

左サイドバーで **Mouse** を開きます。

1. **Pointer Speed とハードウェア DPI：** **Pointer & Scroll → DEVICE** でメインマウスの **Pointer Speed** を調整します（デバイスごとに保存されます）。対応する Logitech マウス（MX Master 3S / 4 や Lift など）を使っている場合は、大型外部ディスプレイに合わせて **DPI** スライダーも快適な基準値に設定します。なお、`Pointer Speed` は macOS のトラッキング応答を調整するものであり、macOS のネイティブ加速カーブ自体をオン／オフするものではありません。リニアな追従を好む場合は、macOS 14 以降の **システム設定 → マウス → 詳細 → ポインタの加速** と組み合わせて設定できます。
2. **キャンバス上での Smooth Scroll：** ブラウザ、Finder、レイヤーパネルでの滑らかな移動のために **SMOOTH SCROLL → Enabled** をオンにします。
   - **修飾キーによる自動バイパス：** いずれかの修飾キー（`⌘`、`⌥`、`⌃`、`⇧`、`Fn`）を押している間はスムーズスクロールが自動的に一時停止するため、`⌘ + スクロール` や `⌥ + スクロール` によるキャンバスズームがオーバーシュートせず正確に決まります。
   - **必要に応じたアプリ別オフ：** 3D ビューポートやベクターキャンバスなど、常に生のホイール入力を使いたいアプリがある場合は、**APP SCOPE** でそのアプリを選び、そのアプリだけ **Smooth Scroll** をオフにします。

## 2. キャンバス作業に効くマウスアクションを割り当てる

デザインツール専用のショートカットは **APP SCOPE** で対象アプリを選んで設定し、汎用ナビゲーションは **Global** に残します。

| スロット＆ジェスチャー | スコープ | 推奨アクション | 活用ポイント |
| --- | --- | --- | --- |
| `S1 · Click` / `S2 · Click` | Global | **Back** / **Forward** | ブラウザのリファレンス、デザインシステム、Finder の履歴移動 |
| `T · Drag Left / Right` | Global | **Switch Space Left / Right** | キャンバス用の Space と参考資料／Slack 用の Space を瞬時に往復 |
| `M` または `S2` + ホイール | Global / デザインアプリ | **Gestures & Scrolling → Trackpad Zoom** | 割り当てたボタンを押しながらホイールを回して滑らかなピンチ風ズーム |
| `WL / WR`（またはサムホイール） | Global | 横スクロール（未割り当て既定）または **Scroll Left / Right** | 横長のタイムライン、フレーム、アートボードを水平パン |
| `S1 · Click` / `S2 · Click` | Figma / Sketch（App Scope） | 記録したショートカット（`⇧1` 全体表示、`⇧2` 選択範囲にズーム、`⌘\` UI 切り替え など） | フレーム確認時に左手をフリーに保てる |
| `S2 · Long Press`（0.5秒） | Global | **Screenshot & Recording → Capture Selection to Clipboard** | 視覚リファレンスを切り取ってそのままキャンバスへ貼り付け |

:::tip 対応 Logitech マウスでのサイドボタンスクロール
サムホイールのない **Logi Lift** などの対応 Logitech マウスでは、設定したサイドボタンを押しながらホイールを回すことで、滑らかな横スクロールやズームが行えます。
:::

## 3. Input Sources でデザインツールの単一キーショートカットを守る

Figma、Illustrator、Photoshop、Blender の単一キーショートカット（`V`、`R`、`T`、`F`、`A`、`Space`）は、キーボードが日本語 IME などの非 ASCII 状態になっているとすぐに反応しなくなります。

**Input Sources** を開き、**Automatic Switching** をオンにして次のルールを追加します。

- **App Rules：**
  - `Figma` / `Sketch` / `Adobe Illustrator` / `Adobe Photoshop` / `Blender` → `ABC`（ASCII）
  - チームチャットアプリ（`Slack`、`WeChat`、`DingTalk`、`メッセージ`）→ 普段使うコミュニケーション言語
- **Web Rules**（Safari、Chrome、Edge、Brave、Opera、Arc に対応・Firefox 非対応）：
  - `figma.com` → `ABC`（ブラウザ版 Figma でも単一キーショートカットを確実に機能させます）
  - レビューボード、デザイン Wiki、フィードバックツール → チームの記述言語

## 4. 任意：マイクロコピーやレビュー共有に AIx を活用する

UX コピー、デザイン意図の説明、バイリンガルのレビューコメントを書く際は、**AIx → Actions** を開いて **Simplify**、**Polish**、**Translate** をクイックメニューにピン留めします。ドキュメント・ブラウザ・チャットだけでメニューを使いたい場合は、**AIx → Service** でキャンバス系アプリを除外できます。

## 動作確認チェックリスト

1. キャンバス上で `⌘` または `⌥` を押しながらズームし、スムーズスクロールがきれいにバイパスされることを確認します。
2. 水平パン（サムホイール、ホイールチルト、またはサイドボタンスクロール）と Space 切り替えを試します。
3. チームチャットから Figma に切り替えて `V` / `F` / `T` を押し、入力ソースが自動で `ABC` に切り替わることを確認します。

## 関連ドキュメント

- [スムーズスクロール](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [Pointer Speed とハードウェア DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [アプリ＆Web サイトルール](/docs/input-source/app-and-website-rules)
- [AIx テキストアクション](/docs/aix/overview)
