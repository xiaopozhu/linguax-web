---
title: "ログと診断"
description: "General → SupportからLinguaXのDiagnostics Centerを開き、安全にログを取得・書き出してhello@linguax.appへ不具合報告する手順を解説します。"
keywords:
  - LinguaX ログ
  - LinguaX 診断
  - LinguaX 不具合報告
  - LinguaX サポートメール
---

# ログと診断

マウスボタン、スクロールジェスチャー、入力ソースルール、AIx アクションが期待通りに動かないとき、**Diagnostics Center** から書き出した診断バンドルをお送りいただくと、何度もやり取りする代わりに数分で原因を特定できます。

## Diagnostics Center を開く {#how-to-enable-diagnostics-in-release-build}

### ログの取得と書き出し {#session-unlock-from-settings}

1. LinguaX を開き、左サイドバーの **General → Support** に移動します。
2. **Diagnostics** の下にある **Diagnostics Center** をクリックします。パネルを開いた瞬間に記録が自動で開始されます。
3. **Diagnostics Center パネルを開いたまま**、不具合を1〜2回再現します（例：反応しないサイドボタンを押す、2つのブラウザタブを切り替えるなど）。
4. **Export Diagnostics** をクリックしてバンドルを保存し、パネルを閉じます（閉じると記録は自動停止します）。
5. 書き出したバンドルと再現手順を **[hello@linguax.app](mailto:hello@linguax.app)** までメールでお送りください。

```mermaid
flowchart TD
    S["General → Support"] --> D["Diagnostics Center を開く<br/>（記録が自動開始）"]
    D --> R["パネルを開いたまま<br/>問題を再現する"]
    R --> E["Export Diagnostics をクリック<br/>パネルを閉じる（記録自動停止）"]
    E --> A["バンドルと再現手順を<br/>hello@linguax.app へ送信"]
```

### Diagnostics Center が記録する内容（および除外する内容）

Diagnostics Center は以下の3つの技術ビューを表示・書き出します。
- **Lifecycle summary** — アプリバージョン、macOS バージョン、権限状態、スリープ／復帰遷移。
- **Device capability matrix** — 接続マウス、VID:PID、接続経路（Bluetooth / Bolt / Unifying / LIGHTSPEED / 有線 USB）、検出された HID++ 機能。
- **Real-time event stream** — パネルを開いている間のボタン／ジェスチャー／スクロール／ルールイベント。

:::info 診断エクスポートにおけるプライバシー保護
診断エクスポートに含まれるのはアプリケーションログとデバイスログのみです。入力した文章、クリップボードの内容、AIx の入出力テキスト、ライセンスファイルの中身は **一切含まれません**。念のため、パスワードや機密情報が写り込んだスクリーンショットの添付は避けてください。
:::

## 不具合報告チェックリスト

**[hello@linguax.app](mailto:hello@linguax.app)** へご連絡いただく際、該当する項目を添えていただけるとスムーズです。

- **環境：** LinguaX のバージョン（左下または **General → About & License** に表示）と macOS バージョン。
- **Mouse 関連の問題：** 正確なマウス機種名、接続方式（Bluetooth / Bolt / Unifying / LIGHTSPEED / 有線 USB）、他のマウスユーティリティの有無。
- **Input Sources 関連の問題：** 対象のアプリ名またはブラウザ名、対象ドメイン（Web Rule の場合）、期待した入力ソースと実際の入力ソース。
- **AIx 関連の問題：** サービスモード（**LinguaX AI** / **Your API**）、最前面アプリ名、表示されたエラー文言。
- **簡潔な再現手順：**
  1. `<アプリまたは Web サイト>` を開く。
  2. `<操作または A から B への切り替え>` を行う。
  3. **期待した動作：** `<本来の挙動>`。
  4. **実際の動作：** `<実際に起きた挙動>`。

## 送信前のクイック確認

1. **General → Permissions** で **Accessibility** と **Input Monitoring** の両方が **Granted** になっているか確認します。
2. アップグレード直後の古い状態を排除するため、LinguaX を一度終了して開き直します。
3. マウス関連の問題であれば、**Mouse → Test Gestures** で一度テストします。

## フィードバック謝礼ポリシー

**[hello@linguax.app](mailto:hello@linguax.app)** に届いたメールはサポートボットではなく開発者本人が直接目を通しています。LinguaX の細かなハードウェア対応や macOS 固有の修正の多くは、2分ほどで書き出していただいた診断バンドルから生まれました。

お送りいただいた不具合報告や機能フィードバックが採用され LinguaX のリリースに反映された場合、Ermulin Studio よりお礼として **1年間ライセンス** を進呈しています。

## 関連ドキュメント

- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
- [よくある問題](/docs/troubleshooting/common-issues)
- [macOS の権限設定](/docs/troubleshooting/permissions-on-macos)
- [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)
