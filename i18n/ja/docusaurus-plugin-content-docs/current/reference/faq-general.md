---
title: "よくある質問（FAQ）"
description: "LinguaXのよくある質問。マウス互換性、キーボード自動化、入力ソース自動切り替え、AIxテキストアクション、プライバシー境界、30日無料体験と$9.9買切りを解説します。"
keywords:
  - LinguaX FAQ
  - LinguaX よくある質問
  - LinguaX ヘルプ
  - LinguaX 価格 FAQ
---

# よくある質問（FAQ）

## LinguaX とは何ですか？

LinguaX は、4つの独立した機能を1つのアプリにまとめた約 10 MB のネイティブ macOS ユーティリティです。

- **Mouse** — スムーズスクロール、サイドボタン＆4方向ドラッグジェスチャー割り当て、Modifier Hold（プッシュトゥトーク）、アプリ別上書き、デバイス別 Pointer Speed、ネイティブ Logitech HID++ ハードウェア DPI / SmartShift 制御。
- **Keyboard** — グローバルショートカット、9種類の Logitech HID コンシューマーキー、定型文ペースト、ローカル AppleScript（内蔵テンプレート3種）、Apple ショートカット。
- **Input Sources** — アプリや Web サイトドメインに応じた入力ソース自動切り替え、ダイレクト切り替えショートカット。
- **AIx** — **LinguaX AI** または **Your API** を使って選択テキストに実行する専門ライティングアクション（Polish、Proofread、Simplify、Expand、Translate、Summarize、およびカスタムプロンプト）。

4つのモジュールは内部的に疎結合になっているため、1つだけ使うことも、4つすべてを副作用なく併用することもできます。

## LinguaX はどんなマウスでも使えますか？

基本機能（スムーズスクロール、縦横独立スクロール反転、デバイス別 Pointer Speed、クリック系ボタン割り当て）は、ドライバ不要で **あらゆる USB / Bluetooth マウス** で動作します。そのうえで、**23モデル**（主に Logitech MX Master、MX Anywhere、M720、M750、M850 L、Lift、POP、G502、G305）では拡張認識と機種別ボタンレイアウトに対応します。詳細は[デバイス互換性](/docs/mouse-plus/device-compatibility)または[Mac マウス互換性データベース](/tools/mouse-compatibility)をご覧ください。

## アカウント登録やクラウド処理は必要ですか？

アカウント登録も行動テレメトリも不要です。マウス、キーボード、入力ソースの主要処理は **すべて Mac 上でローカル実行** されます。ダウンロード、Sparkle アップデート、ライセンス検証にはネットワークを使用します。**iCloud（CloudKit）** による設定同期は任意です。**AIx** は、ユーザーが明示的に AI アクションを実行し、選択中サービスのテキスト転送に同意した場合のみテキストを送信します。詳しくは[プライバシーとセキュリティ](/docs/reference/privacy-and-security)をご覧ください。

## LinguaX の価格はいくらですか？ サブスクリプションですか？

LinguaX は **サブスクリプションではありません**。

- **無料トライアル：** 支払い情報やアカウント不要で、主要機能をすべて **30日間** お試しいただけます。
- **Lifetime ライセンス：** **最大3台の Mac** で永久に使える **$9.9 一括払い** です。最新価格については[料金ページ](/pricing)および[トライアルと Lifetime の比較](/docs/reference/trial-vs-lifetime)をご確認ください。
- **AIx の利用について：** AIx の利用には有効な LinguaX ライセンスが必要です。ホスト型 **LinguaX AI** はポイント制（$9.9 のアプリ本体ライセンスとは別枠）で、**Your API** に切り替えればご自身の OpenAI 互換エンドポイントを使い LinguaX ポイント消費ゼロで利用できます。

## 1つのライセンスで何台の Mac に使えますか？

1つの Lifetime ライセンスで **最大3台の Mac** を同時にアクティベートできます。Mac を買い替えた場合は **General → About & License** からディアクティベートすれば、すぐに枠を解放できます。詳しくは[ライセンスのアクティベーション](/docs/reference/license-activation)をご覧ください。

## マウスボタンやジェスチャーが動作しないのはなぜですか？

最も多い原因は次の3つです。

1. **General → Permissions** で **Accessibility**（macOS 27.3 以降では **System & App Protection Override → Override System Protections**）または **Input Monitoring** 権限が未付与になっている。
2. 別のマウスユーティリティ（Logi Options+、Mac Mouse Fix、BetterMouse、Mos、LinearMouse）が同じイベントストリームを奪っている — [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を参照。
3. 機種固有のボタンやジェスチャー制限に該当している（例：`WL/WR` は Click のみ対応、サムボタン長押しは Logitech HID++ 必須）。

症状別の解決策は[マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)をご覧ください。

## Web サイトの入力ソースルールが発動しないのはなぜですか？

次の4点を確認してください。

- **対応ブラウザ：** Web ルールは **Safari、Chrome、Edge、Brave、Opera、Arc** に対応しています。**Firefox はドメインルール非対応** です。
- **権限：** App Rules は Accessibility なしでも動作しますが、Web Rules には **Accessibility**（macOS 27.3 以降では **System & App Protection Override → Override System Protections**）が必要です。
- **ドメイン形式：** `https://` やパスを省き、ドメインのみ（例：`google.com`）を入力してください。
- **優先順位：** 完全一致ドメインの Web Rule > 親ドメインの Web Rule > App Rule > Default Source の順で適用されます。

詳しくは[アプリ＆Web サイトルール](/docs/input-source/app-and-website-rules)と[macOS の権限設定](/docs/troubleshooting/permissions-on-macos)をご覧ください。

## サポートへの問い合わせや不具合報告の方法は？

**[hello@linguax.app](mailto:hello@linguax.app)** までメールでご連絡ください。**General → Support → Diagnostics Center** から書き出した診断バンドルを添付いただくと、より迅速に調査できます。手順は[ログと診断](/docs/troubleshooting/logs-and-diagnostics)をご覧ください。
