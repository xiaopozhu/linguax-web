---
title: "macOS 向けマウス拡張機能"
sidebar_label: "概要"
description: "約10 MBのネイティブアプリLinguaXでスムーズスクロール、ボタン・ジェスチャー割り当て、アプリ別上書き、Pointer Speed、LogitechハードウェアDPI/SmartShiftを設定できます。"
image: /img/linguax-mouse.png
keywords:
  - macOS マウス拡張
  - サードパーティ マウス Mac
  - スムーズスクロール Mac
  - マウスボタン 割り当て macOS
  - 軽量 マウスドライバ 代替 Mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# macOS 向けマウス拡張機能

LinguaX の **Mouse** ワークスペースは、サードパーティ製の USB / Bluetooth マウスに macOS ネイティブ水準の操作性をもたらします。調整可能なスムーズスクロール、豊富なボタン＆方向ドラッグジェスチャー、アプリ別上書き、デバイス別 Pointer Speed、そして Logitech HID++ ハードウェア制御（DPI、SmartShift ホイールモード、バッテリー表示）まで、メーカー純正ドライバやカーネル拡張、Electron ランタイムなしで実現します。

## Mouse エンジンの仕組み

LinguaX は汎用 USB / Bluetooth マウスを Universal HID 経路で処理しつつ、認識された23機種では Logitech HID++ または VID:PID プロファイル経由で機種専用スロットやハードウェア制御を有効化します。

```mermaid
flowchart LR
    U["任意の USB / Bluetooth マウス"] --> H["Universal HID 経路<br/>Smooth Scroll・Pointer Speed・標準ボタン"]
    L["対応 Logitech マウス<br/>Bluetooth / Bolt / Unifying / Lightspeed / 有線 G"] --> HP["Logitech HID++ 経路<br/>専用スロット・サムボタン長押し・ハードウェア DPI・SmartShift・バッテリー"]
    H --> SC["スコープ解決<br/>アプリ別上書き → Global 基準設定"]
    HP --> SC
    SC --> APP["お使いの macOS アプリ"]
```

<ThemedImage
  alt={"MX Master 3S のボタンスロット、Side 2 ジェスチャー一覧、Pointer Speed とハードウェア DPI を含む Pointer & Scroll コントロールを表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 主な機能

- **[スムーズスクロール](/docs/mouse-plus/fundamentals/smooth-scrolling)** — カクつくホイール刻みを調整可能な慣性カーブ（**Min Step**、**Speed Gain**、**Duration**）に変換。独立した **Reverse Vertical / Reverse Horizontal**（マウスのみ適用、トラックパッドには影響なし）、修飾キー押下による自動一時停止（`⌘⌥⌃⇧Fn`）、滑らかな横ホイールチルト／サムホイールスクロールを備えています。
- **[ボタン＆サイドボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)** — 統一スロット名（`M`、`S1–S4`、`T`、`SM`、`WL/WR`、`AR`、`G7–G9`、`Extra 1–5`）に対して、macOS の System Features、Apps & Windows、Media Control、Keyboard Shortcuts（`Fn` 組み合わせ、単体 `Delete`、左右区別修飾キー対応）、**Apple Shortcuts**、**Toggle Scroll Wheel Mode**、**Modifier Hold** を割り当てられます。
- **[ジェスチャー割り当て](/docs/mouse-plus/fundamentals/gesture-mapping)** — 1つのボタンに **Click**、**Double-Click**、**Long Press**（0.5秒）、4方向の **Directional Drag**（**Release / Threshold / Interval**）を重ねて設定でき、排他的な **Modifier Hold**（`Fn` または左右 `⌘⌥⌃⇧`）によるプッシュトゥトークや片手修飾キー操作にも対応します。
- **[Pointer Speed とハードウェア DPI](/docs/mouse-plus/fundamentals/pointer-speed)** — 任意のマウスで使えるデバイス別 **Pointer Speed** に加え、対応 Logitech マウス（無線および有線 G シリーズ）では独立した HID++ ハードウェア **DPI** と **SmartShift** ホイールモード切替に対応します。
- **[アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)** — すっきりした Global 基準設定を維持したまま、Xcode、Figma、ブラウザなど特定アプリだけ **Smooth Scroll のオン／オフ** や **ボタンジェスチャー** を上書きできます。
- **[デバイス互換性](/docs/mouse-plus/device-compatibility)** — 任意の USB / Bluetooth マウスでドライバ不要の基本動作を提供し、**23機種**（Logitech 19機種、Razer 2機種、Microsoft 1機種、および Apple Magic Mouse 2 の自動認識）で拡張プロファイルに対応します。

## 内蔵の検証・管理ツール

**Mouse** ワークスペース左カラムの **CONFIGURATION** に以下のツールがあります。

- **Test Gestures** — クリック、長押し、方向ドラッグをその場で検証できるテストパッド（ボタンが他ツールに奪われている場合は[他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)へのリンクも表示されます）。
- **Import / Export** — 自動 **iCloud 同期**に加えて、マウス設定をファイルへ書き出し（既定は `~/Downloads`）したり、マージ／上書きプレビュー付きで読み込んだりできます。
- **Clear All Configurations** — 最初からやり直したい場合、**DANGER ZONE** からマウス割り当てをきれいにリセットできます。

## マウスユーティリティでネイティブ実装が重要な理由

- **約 10 MB のネイティブ macOS アプリ** — ブラウザエンジンを同梱せず、Apple Silicon と Intel の両方で最小限のバックグラウンド CPU 負荷で動作します。
- **スリープ／復帰への高い耐性** — ディスプレイスリープ中は Bluetooth ポーリングを一時停止して意図しないスリープ解除を防ぎ、復帰や Easy-Switch 切替後も HID++ 制御（ボタン、DPI、SmartShift）が自動で回復します。
- **明確なプライバシー境界** — マウスイベントの処理と割り当ては Mac 上でローカル完結し、アカウントも行動テレメトリも不要です。詳細は[プライバシーとセキュリティ](/docs/reference/privacy-and-security)をご覧ください。

## 関連ドキュメント

- [初回セットアップ](/docs/getting-started/first-run)
- [macOS でマウスサイドボタンを割り当てる方法](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [macOS 向け Logi Options+ 代替ガイド](/docs/comparisons/logi-options-plus-alternative-macos)
- [Mos・LinearMouse・Mac Mouse Fix の比較](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)
- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
