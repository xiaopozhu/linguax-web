---
title: "LinguaX 入門"
description: "約10 MBのネイティブmacOSユーティリティLinguaXの公式ドキュメント。マウス操作、キーボード自動化、入力ソース自動切り替え、AIxテキストアクションを解説します。"
image: /img/linguax-mouse.png
keywords:
  - linguax docs
  - LinguaX ドキュメント
  - Mac マウス ユーティリティ
  - 入力ソース 自動切り替え Mac
  - linguax aix
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

LinguaX は、4つの独立した機能 — **Mouse** 拡張、**Keyboard** ショートカット＆自動化、**Input Sources** 自動切り替え、**AIx** テキストアクション — を、ドライバ不要の落ち着いた単一アプリにまとめた約 10 MB のネイティブ macOS ユーティリティです。

各モジュールは個別に動作します。サードパーティ製マウスの操作性改善だけに使うことも、アプリや Web サイトごとのキーボード入力ソース切り替えだけに使うことも、4つすべてを1つの軽量ネイティブプロセスでまとめて活用することもできます。

## ワークスペースの概要

左サイドバーから、5つのメインセクションに直接アクセスできます（右上には全体を一時停止できる **Pause** コントロールがあります）。

| サイドバーセクション | 主な機能 | はじめに読むページ |
| --- | --- | --- |
| **Mouse** | スムーズスクロール、ボタン＆ジェスチャー割り当て、アプリ別上書き、Pointer Speed、Logicool（Logitech）ハードウェア DPI / SmartShift | [Mouse 概要](/docs/mouse-plus/overview) |
| **Keyboard** | グローバルショートカット、9種類の Logitech コンシューマーキー、定型文ペースト、AppleScript テンプレート、Apple ショートカット | [ショートカットとホットキー](/docs/concepts/shortcut-and-hotkeys) |
| **Input Sources** | アプリやブラウザのドメインに応じた入力ソース自動切り替え、ダイレクト切り替えショートカット | [入力ソースの自動切り替え](/docs/input-source/auto-switch) |
| **AIx** | 選択テキストの翻訳・推敲・校正・要約・簡略化・拡張（LinguaX AI または Your API） | [AIx テキストアクション](/docs/aix/overview) |
| **General** | ログイン時起動、メニューバー表示、操作フィードバック HUD、権限管理、ライセンス、Diagnostics Center | [初回セットアップ](/docs/getting-started/first-run) |

<ThemedImage
  alt={"MX Master 3S のボタンスロット、ジェスチャー割り当て、Pointer & Scroll コントロールを表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## まずはここから

LinguaX を初めて使う方は、次の3つの短いガイドでダウンロードから動作確認まで進められます。

1. [インストール](/docs/getting-started/installation) — Homebrew Cask またはアプリケーションフォルダへのドラッグで1分以内に完了します。
2. [初回セットアップ](/docs/getting-started/first-run) — macOS の権限付与（macOS 27.3 の注意点を含む）と最初のルール確認を行います。
3. [クイックツアー](/docs/getting-started/quick-tour) — 5つのサイドバーセクションを5分で一通り確認します。

職種別の設定テンプレートをそのまま使いたい場合は、[開発者向けセットアップ](/docs/getting-started/setup-for-developers)または[デザイナー向けセットアップ](/docs/getting-started/setup-for-designers)をご覧ください。

## 目的別の主要ガイド

### マウスを設定する

- [Mouse 概要](/docs/mouse-plus/overview) — 機能一覧、ネイティブ構成、汎用マウス対応と Logitech HID++ 拡張対応の違い。
- [スムーズスクロール](/docs/mouse-plus/fundamentals/smooth-scrolling) — `Min Step`、`Speed Gain`、`Duration`、修飾キーによる一時解除、縦横独立の反転設定。
- [ボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)と[ジェスチャー割り当て](/docs/mouse-plus/fundamentals/gesture-mapping) — クリック、ダブルクリック、0.5秒長押し、4方向ドラッグ（Release / Threshold / Interval）、`Modifier Hold`。
- [Pointer Speed とハードウェア DPI](/docs/mouse-plus/fundamentals/pointer-speed) — デバイス別の Pointer Speed と、Logitech HID++ の DPI・SmartShift 制御。
- [対応機種](/docs/mouse-plus/device-compatibility) — 汎用 USB / Bluetooth マウスの基本対応、23機種の拡張認識、機種別ガイド。

### キーボードと入力ソースを自動化する

- [ショートカットとホットキー](/docs/concepts/shortcut-and-hotkeys) — Media & System、Apps & Content、Automation、単一キーおよび Logitech コンシューマーキーのトリガー。
- [AppleScript と Apple ショートカット](/docs/keyboard/applescript-and-shortcuts) — ローカル AppleScript（内蔵テンプレート3種）と Apple ショートカット連携。
- [入力ソースの自動切り替え](/docs/input-source/auto-switch)と[アプリ＆Web サイトルール](/docs/input-source/app-and-website-rules) — 優先順位は常に **Web Rule > App Rule > Default Source** です（Safari、Chrome、Edge、Brave、Opera、Arc に対応。Firefox はドメインルール非対応）。

<ThemedImage
  alt={"App Rules と全体の Automatic Switching 設定を表示した LinguaX Input Sources ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

### 音声入力と AIx テキストアクション

- [Mac のプッシュトゥトーク音声入力](/docs/push-to-talk/push-to-talk-voice-typing-mac) — マウスのサイドボタンを **Fn (Globe)** または左右修飾キーとして長押しし、macOS 音声入力、Typeless、Wispr Flow、superwhisper を操作します。
- [AIx テキストアクション](/docs/aix/overview) — 6種類の内蔵ライティングアクション、カスタムプロンプト、Quick Test、Bring Your Own API（macOS キーチェーン保存）。

## LinguaX が選ばれる理由

- **ネイティブ＆軽量** — 約 10 MB のネイティブ macOS アプリ（Apple Silicon / Intel 両対応）。Electron ランタイム、カーネル拡張、肥大化したメーカー純正ドライバは一切不要です。
- **明確なプライバシー境界** — マウス、キーボード、入力ソースの主要処理は Mac 上でローカル実行され、アカウント登録も行動テレメトリもありません。ダウンロード、アップデート、ライセンス検証にはネットワークを使用します。iCloud 設定同期は任意です。AIx はユーザーが明示的にアクションを実行し転送に同意した場合のみテキストを送信します。詳細は[プライバシーとセキュリティ](/docs/reference/privacy-and-security)をご覧ください。
- **ドライバ不要の互換性** — 基本的なマウス機能は任意の USB / Bluetooth マウスでそのまま動作し、23機種では拡張認識と HID++ ハードウェア制御に対応します。
- **わかりやすい価格** — **30日間の全機能トライアル**後、**[$9.9 一括払いの Lifetime ライセンス](/docs/reference/trial-vs-lifetime)**（**3台まで**対応・サブスクリプションなし）に移行できます。ホスト型 **LinguaX AI** はポイント制で、**Your API** を使えば LinguaX ポイントは消費しません。

:::note 開発者よりひと言
LinguaX を作り始めたきっかけはシンプルです。Mac でサードパーティ製マウスと入力ソースを快適に使うために、重い純正スイートや単機能ツールをいくつも常駐させ、スリープ復帰のたびに調子が崩れるのに疲れてしまったからです。開発の背景や設計のこだわりが気になる方は、[Why I Built LinguaX](/docs/reference/why-linguax) も読んでみてください。
:::

## ほかのツールからの移行

- [Logi Options+ の代替](/docs/comparisons/logi-options-plus-alternative-macos) — Electron 製スイートから乗り換えつつ、ハードウェア DPI / SmartShift を維持。
- [Mos・LinearMouse・Mac Mouse Fix の比較](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix) — 単機能無料ツール群と統合ネイティブアプリの比較。
- [MX Master 3S：Logi Options+ からの移行](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) — ステップバイステップの移行手順。

お困りの場合は[よくある質問](/docs/reference/faq-general)や[トラブルシューティング](/docs/troubleshooting/common-issues)をご確認いただくか、[hello@linguax.app](mailto:hello@linguax.app) までご連絡ください。
