---
title: "よくある問題"
description: "macOSでのLinguaXのよくある問題を解決。マウス操作、入力ソース自動切り替え、ブラウザドメインルール、スクリプト、AIx選択メニュー、macOS 27.3権限を解説します。"
keywords:
  - LinguaX 動かない
  - 入力ソース 切り替わらない Mac
  - LinguaX トラブルシューティング
  - LinguaX Web ルール 効かない
---

# よくある問題

**Mouse**、**Keyboard**、**Input Sources**、**AIx** で発生しやすい代表的な問題の切り分けと解決手順をまとめています。

## マウス関連の問題

スクロール、サイドボタン、ジェスチャー、Pointer Speed / DPI、デバイス認識については症状別の専用ガイドがあります。
- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)

**LinguaX をインストールした直後にボタンやスクロールが効かなくなった場合：** 別のマウスユーティリティ（Logi Options+、Mac Mouse Fix、BetterMouse、Mos、LinearMouse）が同じイベントストリームを奪っている可能性があります。他ツール側の入力監視（Input Monitoring）権限を取り消すと即座に解消することがほとんどです — [macOS でのマウスツール競合を解決する](/docs/troubleshooting/conflicts-with-other-tools#mouse-utility-conflict)を参照してください。

## 1. アプリ切り替え時に入力ソースが変わらない

クイックチェック：
- LinguaX が起動しているか確認します（メニューバーアイコンを確認。**General → General** で **Show Menu Bar Icon** をオフにした場合は Spotlight / Finder から再度開いてください）。
- 右上の **Pause** ピルが一時停止になっていないか確認します（`General → General → Enable LinguaX` がオン）。
- **Input Sources → Source Settings → Automatic Switching** がオンになっているか確認します。

解決手順：
1. **Input Sources → App Rules** を開き、対象アプリに正しい入力ソースが割り当てられているか確認します。
2. LinguaX と併用している別の入力ソース自動切り替えツールがあれば終了します。
3. 一度 Finder へ切り替えてから対象アプリへ戻り、動作を確認します。

## 2. ブラウザの Web サイト（ドメイン）ルールが発動しない

クイックチェック：
- **対応ブラウザか？** Web Rules は **Safari、Chrome、Edge、Brave、Opera、Arc** に対応しています。**Firefox はドメインルール非対応** です。
- **Accessibility 権限が許可されているか？** App Rules は Accessibility なしで動作しますが、Web Rules には必要です。**macOS 27.3 以降** の場合は、**システム設定 → プライバシーとセキュリティ → System & App Protection Override** に LinguaX が **Choose Apps** ではなく **Override System Protections** として追加されているか確認してください — [macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照。
- **ドメイン表記が正しいか？** `https://` やパスを含めず、ドメインのみ（例：`google.com` や `docs.example.com`）を入力してください。

解決手順：
1. **General → Permissions** で **Accessibility: Granted** になっているか確認します。
2. より具体的な完全一致ドメインルールが親ドメインルールを上書きしていないか確認します。
3. 初期の macOS 27.3 ベータ版で **Safari のみ** ルールが効かない場合は、macOS 27.3 正式版へアップデートしてください（Apple は正式版で WebKit 連携の不具合を修正しています。詳細は[macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照）。

## 3. キーボードショートカット・AppleScript・Apple ショートカットが動かない

クイックチェック：
- **Keyboard → Shortcut Overview** に **Global Shortcuts · Ready** が表示されており、**General → Permissions** で **Input Monitoring** が **Granted** になっているか確認します。
- そのホットキーが macOS 標準機能（`⌘ Space`、`⌘ Tab`）や他のユーティリティに奪われていないか確認します。

解決手順：
1. Custom Script の場合は、まず **3つの内蔵 AppleScript テンプレート**（`Restart Dock`、`Copy Current Path`、`Clear Pasteboard`）で動作を確認します。
2. スクリプトが **Finder** や **System Events** を操作する際に出る macOS の **オートメーション（Automation）** 許可ダイアログを承認します。
3. `do shell script` を使う場合はバイナリのフルパス（例：`/opt/homebrew/bin/...`）を指定してください。詳細は[AppleScript と Apple ショートカット](/docs/keyboard/applescript-and-shortcuts)を参照してください。

## 4. AIx 選択メニューが出ない、または失敗する

クイックチェック：
- **メニュー有効＆同意済みか？** **AIx → Overview**（選択メニューがオン）と **AIx → Service**（現在選択中サービスのテキスト転送同意が承認済みであること。サービスを切り替えると同意はリセットされます）を確認します。
- **除外アプリに入っていないか？** **AIx → Service** の除外リストに最前面アプリが入っていないか確認します。
- **ライセンスと文字数上限：** LinguaX のライセンスが有効であること、選択テキストが **20,000 文字以内** であること、および **Your API** モードではエンドポイント URL・モデル名・API キーが正しいことを確認します。
- **ブラウザアクセス：** **AIx → Service** でブラウザテキストアクセスを有効にし、表示される Automation 許可ダイアログを承認します。

## 推奨トラブルシュート順

```mermaid
flowchart TD
    S(["機能が動作しない"]) --> A{"LinguaX が起動中で<br/>Pause されていない？"}
    A -- いいえ --> R1["LinguaX を開き再開する<br/>右上 Pause / Enable LinguaX"]
    A -- はい --> P{"General → Permissions:<br/>Accessibility + Input Monitoring が Granted？"}
    P -- いいえ --> R2["権限を許可する<br/>macOS 27.3: Override System Protections<br/>その後アプリを再起動"]
    P -- はい --> M{"ルール・割り当て・<br/>スコープは正しい？"}
    M -- いいえ --> R3["APP SCOPE、Web Rule ドメイン、<br/>対応ブラウザ（Firefox 非対応）を確認"]
    M -- はい --> O{"他のマウスまたは IME<br/>ユーティリティが起動中？"}
    O -- はい --> R4["切り分けテストを行い<br/>競合ツールの権限を取り消す"]
    O -- いいえ --> LG["General → Support →<br/>Diagnostics Center でログを書き出す"]
```

## それでも解決しない場合

- [macOS の権限設定](/docs/troubleshooting/permissions-on-macos)
- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
- [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)
- [ログと診断](/docs/troubleshooting/logs-and-diagnostics) — 診断バンドルを書き出して [hello@linguax.app](mailto:hello@linguax.app) までお送りください
