---
title: "クイックツアー"
description: "LinguaXの5つのサイドバー機能（Mouse・Keyboard・Input Sources・AIx・General）を5分で一通り確認できるガイドツアーです。"
image: /img/linguax-settings.png
keywords:
  - LinguaX クイックツアー
  - LinguaX ガイド
  - Mac マウスアプリ ツアー
  - LinguaX 画面解説
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# クイックツアー

このガイドツアーでは、LinguaX の5つのサイドバーワークスペースを順番に巡り、各設定の場所を把握しながら約5分で動作確認を行います。

## 1. Mouse — デバイス、ジェスチャー、Pointer & Scroll

左サイドバー先頭の **Mouse** を開きます。現在使用中のマウスに関する設定がすべて横に並んで一覧できます。

- **左カラム：** 接続デバイスの状態（機種名、接続方式、BLE / Logitech HID++ マウスのバッテリー残量）、インタラクティブなボタン図、**Test Gestures**、**Import / Export**、**Clear All Configurations**。
- **中央カラム：** **APP SCOPE**（`Global` またはアプリ別の上書き設定）と、選択したボタンスロットのジェスチャー一覧（`Click`、`Double-Click`、`Long Press`、`Modifier Hold`、4方向の `Directional Drag`）。
- **右カラム（`Pointer & Scroll`）：** デバイス別の **Pointer Speed**（対応 Logitech マウスでは独立したハードウェア **DPI** スライダーも表示）、全体の **Smooth Scroll**（`Enabled`、`Min Step`、`Speed Gain`、`Duration`）、および **Reverse Vertical / Reverse Horizontal** トグル。

**1分チェック：** Smooth Scroll を有効にし、サイドボタン（`S1` または `S2`）の1つに **Mission Control** を割り当てて **Test Gestures** で動作を確認します。

## 2. Keyboard — グローバルショートカットと自動化

**Keyboard** を開くと、キーボード操作で起動するアクションを **Media & System**、**Apps & Content**、**Automation** の3グループで管理でき、**All Shortcuts** ですべてを一覧できます。右側の **Shortcut Overview** カラムではグローバルショートカットが有効になっているかを確認できます。

<ThemedImage
  alt={"Media & System、Apps & Content、Automation に分類された All Shortcuts を表示する LinguaX Keyboard ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-keyboard.png'),
    dark: useBaseUrl('/img/linguax-keyboard-dark.png'),
  }}
  width="640"
/>

**1分チェック：** **+ Add** をクリックして **Toggle Dark Mode** または内蔵の **Clear Pasteboard** AppleScript テンプレートにショートカットを割り当て、一度実行してみます。

## 3. Input Sources — アプリルール、Web ルール、直接切り替え

**Input Sources** では、目の前の作業内容に合わせてキーボードの入力言語を自動で揃えます。

- **Overview：** 有効な入力ソースと自動切り替えの状態。
- **Shortcuts：** 循環切り替えなしで特定の入力ソースへ直接ジャンプするホットキー。
- **App Rules：** アプリごとの既定入力ソース（Accessibility 権限なしで動作します）。
- **Web Rules：** ドメイン単位でブラウザの入力ソースを上書き（完全一致ドメインを優先し、次に `mail.google.com` → `google.com` のように親ドメインへフォールバック。先頭の `www.` は除去されます）。Safari、Chrome、Edge、Brave、Opera、Arc に対応し、Firefox は非対応です。
- **Source Settings（右カラム）：** **Automatic Switching** のマスタースイッチと **Default Source** フォールバック。

**1分チェック：** App Rule を1件（例：コードエディタ → `ABC`）と Web Rule を1件追加し、ウィンドウやブラウザタブを切り替えて確認します。

## 4. AIx — 選択テキストに対するアクション

**AIx** では、対応アプリ上で選択したテキストに対して専門のライティングアクション（**Polish**、**Proofread**、**Simplify**、**Expand**、**Translate**、**Summarize**、およびカスタムプロンプト）を実行できます。

- **Overview：** サービス状態の確認、選択メニューのオン／オフ、サンプル文で試せる **Quick Test**（最大 20,000 文字、テスト文は保存されません）。
- **Actions：** よく使うアクションをクイックメニューの上部にピン留めし、ドラッグで並び替え。
- **Service：** **LinguaX AI**（ポイント制）または **Your API**（OpenAI 互換エンドポイント、API キーは macOS キーチェーンに保存）を選択し、テキスト転送への同意確認やメニューを表示しない除外アプリを設定。
- **Activity：** 直近7日間のローカルメタデータを確認（テキスト本文は保存されません）。

**1分チェック：** **AIx → Service** でサービスを確認・設定し、**AIx → Overview → Quick Test** で短い1文を試します。

## 5. General — 動作設定、権限、ライセンス、サポート

**General**（歯車アイコン）ではアプリ全体の設定を管理します。

- **General：** **Enable LinguaX**（右上の **Pause** ピルと連動）、**Launch at Login**、**Show Menu Bar Icon**、**Automatic Updates**、**Show Action Feedback**、**App Language**。
- **Permissions：** **Accessibility** と **Input Monitoring** のリアルタイム状態表示とワンクリックの **Open Settings**。
- **About & License：** 現在のバージョン、トライアルまたは Lifetime の状態、アクティベーション情報。
- **Support：** 問題発生時にログの記録と書き出しを行う **Diagnostics Center** を開きます。

<ThemedImage
  alt={"Enable LinguaX、Launch at Login、Show Menu Bar Icon、Automatic Updates、Show Action Feedback を表示する LinguaX General 設定画面"}
  sources={{
    light: useBaseUrl('/img/linguax-settings.png'),
    dark: useBaseUrl('/img/linguax-settings-dark.png'),
  }}
  width="640"
/>

## 次のステップ

- [開発者向けセットアップ](/docs/getting-started/setup-for-developers) / [デザイナー向けセットアップ](/docs/getting-started/setup-for-designers) — そのまま使える設定テンプレート
- [Mouse 概要](/docs/mouse-plus/overview) — スクロール、ジェスチャー、ハードウェア DPI の詳しい解説
- [ショートカットとホットキー](/docs/concepts/shortcut-and-hotkeys) — アクション分類、Logitech コンシューマーキー、AppleScript
- [AIx テキストアクション](/docs/aix/overview) — Translate、Polish、Your API の詳細設定
