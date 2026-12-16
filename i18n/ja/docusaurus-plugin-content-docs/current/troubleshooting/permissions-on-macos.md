---
title: "macOS の権限設定"
description: "LinguaXに必要なmacOS権限と理由を解説。アクセシビリティ（macOS 27.3のSystem & App Protection Override）、入力監視、任意のオートメーションを案内します。"
image: /img/linguax-permissions.png
keywords:
  - LinguaX 権限
  - アクセシビリティ 権限 Mac マウス
  - 入力監視 権限 Mac
  - macos 27.3 system and app protection override
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# macOS の権限設定

LinguaX が使用するのは **2つの基本プライバシー権限**（**Accessibility（アクセシビリティ）** と **Input Monitoring（入力監視）**）、および AppleScript やブラウザテキスト読み取りが他アプリと連携する際に必要となる任意のアプリ別 **Automation（オートメーション）** 権限です。LinguaX が **フルディスクアクセス（Full Disk Access）** を要求することは **一切ありません**。

## 権限一覧マトリクス

| 権限 | 有効になる機能 | 必要とするモジュール |
| --- | --- | --- |
| **Accessibility** *（macOS 27.3 以降：**System & App Protection Override**）* | マウスイベントタップ、スムーズスクロール、Pointer Speed、キーボードショートカット送信、アクティブブラウザタブの URL 取得、AIx 用の選択テキスト取得 | **Mouse**、**Keyboard 出力**、**Input Sources Web Rules**、**AIx 選択メニュー** |
| **Input Monitoring** | HID デバイス管理、マウスボタンおよびグローバルキーボードショートカットの取得 | **Mouse** ボタン＆HID++ 取得、**Keyboard** ショートカット |
| **Automation** *（任意・対象アプリごと）* | AppleScript による Finder / System Events 制御、または AIx / Web Rules 向けのブラウザテキスト取得 | それらを必要とするスクリプトやブラウザ機能を実行したときのみ macOS が確認 |
| **Full Disk Access** | **未使用** | 一切不要です — トラブルシュート目的でも付与しないでください |

:::note アプリ単位の入力ソース切り替えには Accessibility 不要
**Input Sources → App Rules** は Accessibility 権限なしで動作します。Accessibility が必要なのは **Web Rules**（アクティブタブ URL 取得）、Mouse 機能、Keyboard アクション、AIx 選択読み取りのみです。
:::

## 権限の確認と許可手順

1. LinguaX を開き、**General → Permissions** に移動します。
2. **Accessibility** と **Input Monitoring** それぞれの **Open Settings** をクリックし、該当する macOS システム設定パネルを直接開きます。
3. 各パネルで **LinguaX** をオンにして LinguaX に戻ると、両方のカードが自動的に **Granted** に更新されます。
4. オンにした直後も **Required** のままの場合は、LinguaX を一度終了して開き直してください。

<ThemedImage
  alt={"Accessibility と Input Monitoring の両方が Granted と表示され Open Settings ボタンが並んだ LinguaX General → Permissions 画面"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## macOS 27.3 以降について {#macos-27-3}

macOS 27.3 では、従来の **Device Control and Data Access** 設定が **System & App Protection Override** と **Accessibility** に分割されました。新しい **Accessibility** リストはスクリーンリーダーなどの支援技術専用となったため、LinguaX はそちらには表示されません。macOS 27.3 において LinguaX が **Accessibility** と呼んでいる権限は、**System & App Protection Override** で付与します。詳細は Apple の [macOS 27.3 リリースノート](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes)を参照してください。

macOS 27.3 へアップグレードする前に付与済みの権限はそのまま維持されます — すでに LinguaX が正常動作している場合は既存設定をそのままにしてください。新規インストールや権限が未付与の場合は次の手順で行います。

1. **システム設定 → プライバシーとセキュリティ → System & App Protection Override** を開きます。
2. 下にスクロールして **+** をクリックし、`/Applications/LinguaX.app` を選択します（このパネルでは macOS の自動許可プロンプトが表示されず、アプリのドラッグ＆ドロップも機能しません）。
3. **Choose Apps** ではなく **Override System Protections** を選び、パスワードで確認します。
4. LinguaX に戻ります。ステータスは自動で更新されますが、一部機能がまだ反応しない場合は LinguaX を一度終了して再起動してください。

すでに **Choose Apps** で LinguaX を追加してしまった場合は、LinguaX の横にある **ⓘ** をクリックし、**Control Your Entire Mac and All Apps** を有効にしてください。

**フル上書き（Override System Protections）が必要な理由：** マウスジェスチャー、ボタン割り当て、スムーズスクロール、グローバルショートカットは、最前面アプリに関係なくシステム全体のイベントをフックします。**Choose Apps** に制限された権限では、リストに LinguaX が並んでいても macOS がシステム全体のイベントを配信しなくなります。

macOS 27.3 に関するその他の注意点：
- LinguaX が System & App Protection Override を使用している間、メニューバーのインジケーターやライブアクティビティが表示されるのは macOS の正常な仕様です。目立ちにくくしたい場合は、**System & App Protection Override** で LinguaX の横にある **ⓘ** をクリックしてライブアクティビティをオフにしてください（有効時は控えめなメニューバーアイコンが残ります）。
- **Input Monitoring** は引き続きプライバシーとセキュリティ内の独立した権限として存在します。
- Apple は、初期の macOS 27.3 ベータ版にあった **Safari や他の WebKit アプリ** との連携に関する不具合を macOS 27.3 正式版（26C62）で修正しました。初期ベータで Safari のみ Web Rules が動作しない場合は、macOS 27.3 正式版へアップデートしてください。
- 背景の詳細は[macOS 27.3 の権限に関するブログ記事](/blog/macos-27-3-permissions-linguax)をご覧ください。

## 症状から必要な権限を特定するフロー

```mermaid
flowchart TD
    S(["どの機能が動作しない？"]) --> AS["アプリ単位の入力ソース切り替え"]
    S --> DS["Web Rules / ブラウザドメイン"]
    S --> MS["マウススクロール / ボタン / ショートカット"]
    S --> AX["AIx 選択メニュー"]
    S --> SC["AppleScript アクション"]
    AS --> OK1["追加権限は不要 —<br/>App Rule と Automatic Switching を確認"]
    DS --> N2{"Accessibility /<br/>Protection Override が許可済み？"}
    N2 -- いいえ --> R1["Accessibility を許可して再起動"]
    N2 -- はい --> OK2["対応ブラウザを確認<br/>（Firefox は非対応）"]
    MS --> N3{"Accessibility と<br/>Input Monitoring の両方が許可済み？"}
    N3 -- 片方不足 --> R2["両方を許可し、終了して再起動"]
    N3 -- 両方あり --> OK3["Test Gestures と<br/>他ツールとの競合を確認"]
    AX --> N5{"Accessibility + AIx 同意 &<br/>メニューが有効？"}
    N5 -- いいえ --> R5["AIx → Overview & Service で有効化"]
    N5 -- はい --> OK5["除外アプリとブラウザアクセスを確認"]
    SC --> N4{"対象アプリの Automation<br/>ダイアログを承認済み？"}
    N4 -- いいえ --> R3["プライバシーとセキュリティ → Automation で許可"]
    N4 -- はい --> OK4["スクリプトエディタでスクリプトをテスト"]
```

## macOS アップデート後の復旧手順

macOS のアップグレード後に権限スイッチがオンに見えるのに LinguaX が反応しなくなった場合（macOS TCC の既知の挙動）：

1. LinguaX を完全に終了します。
2. **システム設定 → プライバシーとセキュリティ** で **Input Monitoring** と **Accessibility**（macOS 27.3 以降は **System & App Protection Override**）を開き、**LinguaX** を選んで **−** で古いエントリを削除してから、**+** で `/Applications/LinguaX.app` を追加し直します。
3. LinguaX を再度起動し、**General → Permissions** で両方とも **Granted** になることを確認します。

## 関連ドキュメント

- [初回セットアップ](/docs/getting-started/first-run)
- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
- [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)
- [ログと診断](/docs/troubleshooting/logs-and-diagnostics)
