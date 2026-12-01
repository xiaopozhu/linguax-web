---
title: "マウスのトラブルシューティング"
description: "症状別にLinguaXのマウス不具合を解決。カクつくスクロール、反応しないサイドボタン、ジェスチャー、Pointer SpeedとLogitech DPI、スリープ復帰を解説します。"
keywords:
  - マウス サイドボタン 効かない Mac
  - スムーズスクロール 止まった Mac
  - マウス 認識されない Mac
  - Logitech DPI 変わらない Mac
---

# マウスのトラブルシューティング

このページではマウス関連のよくある不具合を症状別に整理しています。**症状 → 確認項目 → 解決手順** の順に進めてください。

LinguaX のインストール直後や macOS アップグレード直後から発生した場合は、まず[macOS の権限設定](/docs/troubleshooting/permissions-on-macos)と[他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を確認してください。

```mermaid
flowchart TD
    S(["マウスの症状"]) --> T{"カテゴリは？"}
    T --> SC["スクロールがカクつく / 止まる"]
    T --> SB["サイドボタンが反応しない"]
    T --> G["ジェスチャー / Modifier Hold"]
    T --> DP["Pointer Speed / DPI"]
    T --> DR["デバイスが認識されない"]
    SC --> SC1{"修飾キーを押している？<br/>⌘ ⌥ ⌃ ⇧ Fn"}
    SC1 -- はい --> SCF["仕様通りの動作 — 修飾キーを離す"]
    SC1 -- いいえ --> SC2["APP SCOPE の Smooth Scroll と<br/>競合スクロールツールを確認"]
    SB --> SB1["Test Gestures・APP SCOPE・<br/>権限・ツール競合を確認"]
    G --> G1["0.5秒長押し・ドラッグしきい値・<br/>Modifier Hold の排他動作を確認"]
    DP --> DP1["Pointer Speed と HID++ DPI を分離確認<br/>選択中デバイスを確認"]
    DR --> DR1["23機種リスト vs Universal HID を確認<br/>再接続または手動紐づけ"]
```

## 1. スクロールが滑らかにならない、または止まる

**確認項目：**
- **Mouse → Pointer & Scroll** の **SMOOTH SCROLL → Enabled** がオンになっており、**APP SCOPE** で現在のアプリが Smooth Scroll オフになっていないか。
- **General → Permissions** で **Accessibility** と **Input Monitoring** が両方 **Granted** になっているか（macOS 27.3 以降では **Choose Apps** ではなく **Override System Protections** を確認）。
- **マウスホイール** でスクロールしているか（Apple Trackpad のスクロールは仕様上そのまま通過させます）。
- 修飾キー（`⌘`、`⌥`、`⌃`、`⇧`、`Fn`）を押しっぱなしにしていないか（ズーム精度維持のため修飾キー押下中はスムーズスクロールを自動一時停止します）。
- 競合するスクロールツール（Mos、LinearMouse、Mac Mouse Fix、BetterMouse、Logi Options+）が起動していないか。

**解決手順：**
1. **SMOOTH SCROLL → Enabled** を一度オフにしてからオンに戻します。
2. Finder や Safari などプレーンなアプリで試し、**APP SCOPE** の上書きでないか切り分けます。
3. スリープ復帰後に滑らかさが止まった場合は、LinguaX を一度終了して再起動しイベントタップを再初期化します。

## 2. サイドボタンやサムボタンが反応しない

**確認項目：**
- **Mouse** で対象ボタンスロットにアクションが割り当てられているか（**Global** と **APP SCOPE** の対象アプリの両方を確認）。
- 右上の **Pause** ピルが有効（一時停止状態）になっていないか。
- 他のマウスユーティリティが同じボタンを奪っていないか — **Test Gestures** のすぐ下にある **Buttons or scrolling not working?** をクリックして競合を確認します。

**解決手順：**
1. **Mouse → Test Gestures** を開き、物理ボタンを押して LinguaX にイベントが届いているか確認します。
2. **Test Gestures** に何も表示されない場合は、競合ユーティリティ（Logi Options+、Mac Mouse Fix など）の Input Monitoring 権限を取り消し、**General → Permissions** を再確認します。
3. **サムボタン（`T`）** スロットについては、マウスが Logitech HID++ 経路で認識されているか確認してください（サムボタン長押しには認識済みの Logitech HID++ モデルが必要です）。

## 3. ジェスチャー、Modifier Hold、サイドボタンスクロールが意図通りに動かない

**確認項目：**
- **Long Press** は動かさずに **0.5秒** 長押しする必要があります。途中で動かすと **Directional Drag** として判定されます。
- **Modifier Hold** はそのボタンを排他利用します（保存すると同じスロットの他ジェスチャーは置き換わります）。また対象は **Fn** および **左右の Command / Control / Shift / Option** であり、文字キーやスペースキーは対象外です。
- **ホイールチルト／サムホイール（`WL` / `WR`）** は **Click** のみ対応です。未割り当ての場合、チルトホイールを倒し続けると滑らかに連続スクロールします。
- **Trackpad Zoom / サイドボタンスクロール：** 割り当てたマウスボタンを押したまま、**同時に** ホイールを回します。

**解決手順：**
1. **Mouse → Test Gestures** で長押し時間やドラッグ方向を確認します。
2. 方向ドラッグ中の画面上モードインジケーターを見ながら、反応が早すぎる／遅すぎる場合は **Release / Threshold / Interval** を切り替えます。
3. 現在のアプリで **APP SCOPE** の上書きがグローバルジェスチャーを置き換えていないか確認します。

## 4. Pointer Speed やハードウェア DPI に違和感がある／リセットされる

**確認項目：**
- **Pointer Speed**（`0.1` – `5.0`）と **Logitech ハードウェア DPI** は **Mouse → Pointer & Scroll → DEVICE** にある2つの独立したスライダーで、どちらもデバイスごとに保存されます。
- まったく同じマウスモデル（VID:PID が同一）を2台使う場合は1つのプロファイルを共有します。
- ハードウェア **DPI** は対応 Logitech HID++ マウス（Bluetooth、Bolt / Unifying / LIGHTSPEED レシーバー、および G502 HERO などの有線 Logitech G シリーズ）でのみ利用できます。

**解決手順：**
1. スライダーを動かす前に **Mouse** で意図したマウスが選択されているか確認します。
2. 対応 Logitech マウスでは **DPI を先に** 決め、その後 **Pointer Speed** で微調整してください。
3. **ACTIONS** にある **Reset Defaults** をクリックすると、対応 Logitech マウスはハードウェア既定 DPI、Pointer Speed は既定値（`1.0`）に戻ります。

## 5. デバイスが認識されない、または追加スロットが表示されない

**確認項目：**
- お使いのマウスが[Mac マウス互換性データベース](/tools/mouse-compatibility)の **23機種拡張認識リスト** に入っているか確認します。リスト外のマウス（**MX Ergo**、**G Pro X Superlight / Superlight 2**、**G102 LIGHTSYNC** など）は **Universal HID** で動作します（スムーズスクロール、Pointer Speed、クリック系標準ボタンに対応し、機種固有の追加スロットはありません）。
- **Apple Magic Mouse 2** は設定可能スロットが 0 のため、デバイス一覧から意図的に非表示になっています。
- **Logitech M850 L：** 通常版（PID `0xB049`）が対応対象（`M`、`S1`、`S2`、および上部ボタン `T`）であり、Business 版はリストに含まれていません。

**解決手順：**
1. Bluetooth マウスは一度クリックしてスリープ解除し、HID++ 検出が完了するまで数秒待ちます。
2. デバイス一覧が更新されない場合は USB レシーバーや有線マウスを抜き差ししてください。
3. Logitech マウスの Bolt / Unifying レシーバーをペアリングし直す必要がある場合は、[ブラウザ版ペアリングツール](/tools/pair-logitech-receiver)をご利用ください。

## 6. スリープ復帰後に割り当てが効かなくなる

1. Mac のスリープ解除後、Bluetooth マウスが再接続するまで 2〜3 秒待ちます（LinguaX は省電力のためディスプレイスリープ中は Bluetooth チェックを一時停止し、復帰時に自動再接続します）。
2. それでもボタンが反応しない場合は、LinguaX を一度終了して再起動し、**General → Permissions** を確認してください。

## それでも解決しない場合

**General → Support → Diagnostics Center** を開き、パネルを開いたまま症状を再現してから **Export Diagnostics** をクリックし、お使いのマウス機種名と接続方式（Bluetooth / Bolt / Unifying / LIGHTSPEED / 有線 USB）を添えて **[hello@linguax.app](mailto:hello@linguax.app)** までお送りください。詳細は[ログと診断](/docs/troubleshooting/logs-and-diagnostics)をご覧ください。

## 関連ドキュメント

- [macOS の権限設定](/docs/troubleshooting/permissions-on-macos)
- [他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)
- [デバイス互換性](/docs/mouse-plus/device-compatibility)
- [ログと診断](/docs/troubleshooting/logs-and-diagnostics)
