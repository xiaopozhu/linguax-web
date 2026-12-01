---
title: "インストール"
description: "ドライバ不要・約10 MBのネイティブアプリLinguaXをmacOSに1分以内でインストール。Homebrew Cask・直接ダウンロード・更新・アンインストール手順を解説します。"
keywords:
  - LinguaX インストール
  - LinguaX ダウンロード
  - LinguaX Homebrew Cask
  - brew install linguax
  - Mac マウス ユーティリティ インストール
---

# インストール

LinguaX は署名および公証済みの約 10 MB ネイティブ macOS アプリです。カーネル拡張、メーカー製ドライバ、常駐ヘルパーデーモンを一切インストールしないため、削除するときもアプリをゴミ箱へ移すだけでクリーンにアンインストールできます。

どちらのインストール方法でも、まったく同じユニバーサルバイナリ（Apple Silicon / Intel 対応）が導入されます。

## 動作環境

- **macOS 13.0（Ventura）以降**（macOS 27.3 の権限に関する注意点は[macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照してください）
- **Apple Silicon**（M シリーズ）または **Intel** 搭載 Mac
- ダウンロード、Sparkle アップデート確認、ライセンス検証のためのネットワーク接続
- メーカー製ドライバやカーネル拡張は不要

## 方法 1：Homebrew Cask でインストールする

[Homebrew](https://brew.sh/) をお使いの場合は、公式の [`homebrew/cask`](https://github.com/Homebrew/homebrew-cask) から1コマンドでインストールできます。

```bash
brew install --cask linguax
```

Homebrew が署名済みの `.zip` をダウンロードし、チェックサムを検証したうえで `LinguaX.app` を自動的に `/Applications` へ配置します。

- **アップデート：** `brew upgrade --cask linguax`（Homebrew の自動更新ボットがリリース後まもなく LinguaX の Sparkle appcast に追従します）
- **アンインストール：** `brew uninstall --cask linguax`

## 方法 2：公式サイトから直接ダウンロードする

1. [ダウンロードページ](/download) を開き、**Download Free** をクリックします（最新機能をいち早く試したい場合はパブリックベータ版も選択できます）。
2. ダウンロードした `.zip` アーカイブをダブルクリックして、`LinguaX.app`（約 10 MB）を展開します。
3. `LinguaX.app` を **アプリケーション** フォルダにドラッグします。`~/Downloads` から直接起動しないでください。アプリが `/Applications` にない場合、macOS の App Translocation によって権限設定やアップデートが妨げられることがあります。

## 初回起動

1. `/Applications` から **LinguaX** を開きます。
2. macOS のメニューバーに LinguaX のアイコンが表示されることを確認します。
3. [初回セットアップ](/docs/getting-started/first-run) に進み、**アクセシビリティ（Accessibility）** と **入力監視（Input Monitoring）** を許可して最初の設定をテストします。

:::tip バックグラウンドで静かに自動起動する
**General → General → Launch at Login** を有効にすると、ログイン後に設定ウィンドウを開かずにバックグラウンドで自動起動します。メニューバーをすっきり保ちたい場合は **Show Menu Bar Icon** をオフにしても動作し続けます。再度設定を開くときは Finder や Spotlight から LinguaX を起動してください。
:::

## LinguaX をアップデートする

- **内蔵アップデータ（Sparkle）：** **General → General → Automatic Updates** をオンにするか、更新通知が表示されたときにインストールします。
- **Homebrew Cask：** `brew upgrade --cask linguax` を実行します。
- **手動での置き換え：** [ダウンロードページ](/download) から最新ビルドを取得し（旧バージョンが必要な場合は[以前のバージョンとリリースアーカイブ](/docs/reference/previous-versions)を参照）、LinguaX を終了してから `/Applications` の `LinguaX.app` を置き換えます。

既存のマウス割り当て、キーボードショートカット、入力ソースルールはすべてアップデート後も保持されます（ローカル保存、および任意で iCloud 同期）。

## インストールまたは起動に失敗する場合

- **「LinguaX は壊れています」または Gatekeeper の警告が出る：** ダウンロード破損の可能性を排除するため、[ダウンロードページ](/download) から再ダウンロードし、開く前に `LinguaX.app` を `/Applications` へ移動してください。
- **起動のたびに権限がリセットされる：** `~/Downloads` などに重複コピーが残っていないか確認し、必ず `/Applications/LinguaX.app` から起動してください。
- **リリース直後に Homebrew Cask のチェックサム不一致が出る：** Homebrew が新バージョンを取り込んだあとで `brew update && brew install --cask linguax` を実行してください。

問題が解決しない場合は、[よくある問題](/docs/troubleshooting/common-issues) を確認するか [hello@linguax.app](mailto:hello@linguax.app) までご連絡ください。
