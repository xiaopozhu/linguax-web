---
title: "ログと診断"
description: "LinguaXの診断センターでログを記録・エクスポートし、再現手順とともに不具合を報告する方法。"
keywords:
  - "LinguaX ログ"
  - "LinguaX 診断"
  - "LinguaX 不具合報告"
---


診断情報と再現手順をそろえると、問題の調査を進めやすくなります。

## 診断センターを開く {#how-to-enable-diagnostics-in-release-build}

### 記録とエクスポート {#session-unlock-from-settings}

1. LinguaXを開き、**General → Support**を選びます。
2. **Diagnostics**セクションの**Diagnostics Center**をクリックします。パネルを開くと記録が自動で始まります。
3. 診断パネルを開いたまま、問題を再現します。
4. **Export Diagnostics**をクリックして診断ファイルを保存し、再現手順とともにサポートへ送ります。

```mermaid
flowchart TD
    S["General → Support"] --> D["Diagnostics Centerを開く"]
    D --> R["パネルを開いたまま問題を再現"]
    R --> E["Export Diagnostics"]
    E --> A["診断ファイルと再現手順をサポートへ送る"]
```

診断パネルを閉じると記録は自動で停止します。エクスポートにはアプリとデバイスのログが含まれますが、入力した文字やライセンスファイルの内容は含まれません。

## 集める情報 {#what-to-collect}

- LinguaXのバージョン
- macOSのバージョン
- 問題が起きたアプリ・ブラウザ名
- 対象のドメイン（Webサイトのルールに関する場合）
- 問題が起きた時刻
- 期待した動作と実際の動作
- 簡潔な再現手順

## 再現手順のテンプレート {#reproduction-template}

1. `<アプリまたはWebサイト>`を開く。
2. `<状態A>`から`<状態B>`へ切り替える。
3. 実際の動作：`<起きたこと>`。
4. 期待した動作：`<本来起きるはずのこと>`。

## ルールの記録 {#rule-snapshot-checklist}

問い合わせる前に、次の設定を記録します。

- 適用されるはずのアプリルール
- 適用されるはずのドメインルール（ある場合）
- 対象が広いルールや、重複するルール

## 添付すると役立つもの {#evidence-to-attach}

- 関係するルール設定のスクリーンショット
- 短い画面録画
- アプリ内に表示されたエラーメッセージの正確な文面

個人情報などの機密データが含まれないようにしてください。

## 問い合わせ前の最小確認 {#minimal-validation-before-contacting-support}

1. LinguaXを再起動します。
2. 単純化したルールを1つ試します。
3. 元の手順で再確認します。

解決しない場合は、集めた診断情報を添えてお問い合わせください。

## フィードバックの特典 {#feedback-reward-policy}

フィードバックが採用され、リリースに反映された場合は、1年間のライセンスを進呈します。

## 関連ドキュメント {#related-docs}

- [マウスの問題](/ja/docs/troubleshooting/mouse-issues)
- [よくある問題](/ja/docs/troubleshooting/common-issues)
- [macOSの権限](/ja/docs/troubleshooting/permissions-on-macos)
- [ほかのツールとの競合](/ja/docs/troubleshooting/conflicts-with-other-tools)
