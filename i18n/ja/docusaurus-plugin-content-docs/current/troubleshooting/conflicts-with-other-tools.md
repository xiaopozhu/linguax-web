---
title: "他ツールとの競合"
description: "macOS上でLinguaXと他のマウス／入力ソース切り替えユーティリティが競合したときの解決ガイド。切り分けテスト、入力監視の取り消し、クリーン移行を解説します。"
keywords:
  - マウスツール 競合 Mac
  - LinearMouse 競合 LinguaX
  - Logi Options 競合 Mac
  - Mac Mouse Fix 競合
---

# 他ツールとの競合

macOS の同じ低レイヤーマウス／キーボードイベントストリームをフックする2つのユーティリティ（例：**Logi Options+**、**Mos**、**LinearMouse**、**BetterMouse**、**Mac Mouse Fix**、**SteerMouse**、**Scroll Reverser** などと LinguaX）を同時に起動すると、イベントタップ同士が奪い合います。**1つの役割につき1つのツール** に絞ることで、競合を根本から解消できます。

## マウスツール競合の典型的な症状

- スクロールが二重にスムーズ化されたり、カクついたり、意図せず方向が反転したりする。
- サイドボタンやジェスチャーが2回発火する、または LinguaX に届かない。
- マウスを動かすと Pointer Speed や DPI が別の値へ戻ってしまう。
- 別ツールが先にイベントを奪うため、あるアプリでは動くのに別アプリでは動かない。

### クイック切り分けテスト

1. 他のマウスユーティリティをすべて終了します（メニューバー常駐ヘルパーやバックグラウンドエージェントを含む）。
2. LinguaX のみを起動した状態にします。
3. **Mouse → Test Gestures** を開き、スムーズスクロール、サイドボタン1つ、ジェスチャー1つをテストします。

これで挙動が即座に安定すれば、別ツールがイベントストリームを横取りしていたことが確定します。

## マウスユーティリティ競合の解決（Options+、Mac Mouse Fix など） {#mouse-utility-conflict}

方法 A（手軽で元に戻しやすい）または方法 B（長期的に最もクリーン）のどちらかを選びます。

### 方法 A — 他ツールの Input Monitoring を取り消す（元に戻せる）

1. **システム設定 → プライバシーとセキュリティ → Input Monitoring（入力監視）**（および **Accessibility**、または [macOS 27.3 以降](/docs/troubleshooting/permissions-on-macos#macos-27-3) では **System & App Protection Override**）を開きます。

   <img src="/img/macos-privacy-input-monitoring-panel.jpg" alt="Input Monitoring と Accessibility を表示する macOS のプライバシーとセキュリティ設定" width="80%" />

2. 競合ツールのスイッチを **オフ** にし、**LinguaX のみオン** に保ちます。

   <img src="/img/revoke-conflict-tool-input-monitoring.jpg" alt="競合ツールの Input Monitoring をオフにする画面" width="80%" />

3. **確認：** **Mouse → Test Gestures**（または **General → Support → Diagnostics Center → Realtime Events**、[ログと診断](/docs/troubleshooting/logs-and-diagnostics)参照）を開き、サイドボタンを押してイベントが LinguaX に直接届くことを確認します。

**知っておくと安心：** マウス本体のファームウェアに保存済みの設定（キーボードバックライトやレシーバーペアリングなど）は、Options+ の Input Monitoring を外してもそのまま残ります。対応 Logitech マウスの **Pointer Speed**、**ハードウェア DPI**、**SmartShift** ホイールモードは LinguaX がネイティブ制御します — [Pointer Speed とハードウェア DPI](/docs/mouse-plus/fundamentals/pointer-speed)を参照してください。

### 方法 B — 競合ツールをアンインストールする（クリーン構成）

他ツールの残り機能が不要であれば、アンインストールしておくことで将来の macOS アップデート後にバックグラウンドエージェントが復活するのを防げます。

- **Logi Options+：** Logitech 純正アンインストーラを実行し、`~/Library/LaunchAgents/com.logi.optionsplus.*` に残った LaunchAgent を削除します。詳しい手順は[MX Master 3S：Logi Options+ なしの Mac 設定](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options#2-quit-and-uninstall-options)を参照してください。
- **Mac Mouse Fix：** Mac Mouse Fix のメニューから **Uninstall** を実行します。
- **その他：** アプリを終了し、ログイン項目から削除したうえでゴミ箱へ移します。

### どちらを選ぶべきか？

- **権限取り消し（方法 A）：** **Logitech Flow**、キーボードバックライト管理、メーカー製ファームウェア更新のために Logi Options+ を手元に残しておきたい場合。
- **アンインストール（方法 B）：** スクロール、ボタン／ジェスチャー割り当て、Pointer Speed、ハードウェア DPI、SmartShift をすべて LinguaX で賄えており、軽量ネイティブアプリ1本に統一したい場合。

## 入力ソース切り替えツールとの競合

LinguaX の **Input Sources** と別の入力ソース自動切り替えツール（Input Source Pro や Karabiner の IME ルールなど）を併用すると、ウィンドウ切替直後に配列が行ったり来たりすることがあります。

1. もう一方のツールを終了するか、自動切り替え機能をオフにします。
2. 入力ソース自動切り替えの担当を1つのツールに統一します。
3. App Rule 1件と Web Rule 1件を試し、切り替えが1回で安定することを確認します。

## 復旧フロー

```mermaid
flowchart TD
    S(["二重動作や設定の奪い合いが発生"]) --> Q["他のマウス＆IME ユーティリティを終了"]
    Q --> B["LinguaX 単体で検証<br/>Test Gestures + ルール1件"]
    B --> R{"単体なら安定する？"}
    R -- いいえ --> LG["General → Support →<br/>Diagnostics Center でログを書き出す"]
    R -- はい --> E["他のツールを1つずつ有効に戻す"]
    E --> C{"競合が再発した？"}
    C -- いいえ --> D["完了 — クリーンに共存"]
    C -- はい --> N["そのツールの Input Monitoring を取り消すか<br/>重複機能のみオフにする"]
    N --> E
```

## 関連ドキュメント

- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
- [よくある問題](/docs/troubleshooting/common-issues)
- [macOS の権限設定](/docs/troubleshooting/permissions-on-macos)
- [ログと診断](/docs/troubleshooting/logs-and-diagnostics)
