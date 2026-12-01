---
title: "デバイス互換性"
sidebar_label: "概要"
description: "LinguaXのmacOSマウス認識仕様。汎用USB/Bluetoothマウスの基本対応、23機種の拡張認識、有線・無線Logitech HID++制御、レシーバーペアリングを解説します。"
keywords:
  - Mac マウス ドライバ不要
  - Logitech HID++ macOS
  - Bluetooth マウス バッテリー Mac
  - Logi Options+ 代替 Mac
  - Logitech レシーバー macOS
---

# デバイス互換性

LinguaX は macOS 上の **あらゆる USB / Bluetooth マウス** で動作します。カーネル拡張、メーカー純正ドライバ、アカウントは一切不要です。マウスを接続またはペアリングするだけですぐにスムーズスクロール、デバイス別 Pointer Speed、標準ボタン割り当てが利用でき、さらに **23の認識済みモデル** では機種別のボタン図やハードウェア制御が解放されます。

## 3段階の互換性マトリクス

| 機能 | Logitech HID++（無線＆有線 G） | VID:PID プロファイル（Logitech 以外） | Universal HID（一覧外の任意マウス） |
| --- | :---: | :---: | :---: |
| スムーズスクロール＆縦横独立反転 | 対応 | 対応 | 対応 |
| デバイス別 Pointer Speed | 対応 | 対応 | 対応 |
| 標準ボタン（`M`、`S1`、`S2`） | 対応 | 対応 | 対応（クリック系） |
| 機種別図と拡張スロット（`T`、`SM`、`WL/WR`、`AR`、`G7–G9`） | 対応（機種依存） | 対応（機種依存） | 標準スロットのみ |
| サムボタン（`T`）長押し | 対応 | — | — |
| ハードウェア **DPI** ＆ **SmartShift** ホイールモード | 対応 Logitech モデル（Bluetooth、Bolt、Unifying、Lightspeed、有線 G シリーズ） | — | — |
| バッテリー残量表示 | 対応（HID++ および BLE Battery Service） | BLE Battery Service のみ | BLE Battery Service のみ（有線 USB は対象外） |

## 23機種の拡張認識 {#any-mouse-plus-enhanced-recognition-for-23-models}

LinguaX には **23機種** の拡張認識リストが組み込まれています（各モデルの USB ID や設定可能スロットはインタラクティブな **[Mac マウス互換性データベース](/tools/mouse-compatibility)** と直接同期されています）。

- **Logitech（19機種）：** MX Master、MX Master 2S、MX Master 3、MX Master 3S、MX Master 4、MX Anywhere 2、MX Anywhere 2S、MX Anywhere 3、MX Anywhere 3S、M720 Triathlon、M750、M750 L、M850 L（通常版）、M585 / M590、Lift、POP Mouse、G502 X、G502 HERO、G502 Proteus Spectrum、G305 LIGHTSPEED。
- **その他ブランド（4機種）：** Microsoft Surface Precision、Razer Viper Ultimate、Razer DeathAdder V3、Apple Magic Mouse 2（自動認識のうえ意図的に非表示 — 後述）。

### 知っておきたい機種別の注意点

- **Logitech M850 L（通常版、PID `0xB049`）：** 設定可能スロットはホイールクリック（`M`）、戻る（`S1`）、進む（`S2`）、上部 DPI／ポインタ速度ボタン（`T`）の4つです。ここでの `T` はサムレストではなく上部ボタンを指します。Business 版は現在の認識リストに含まれておらず、上部 DPI キーの再割り当てはハードウェア DPI 制御とは別扱いです。
- **G502 X、G502 HERO、G502 Proteus Spectrum：** 名前付き **G7 / G8 / G9** キーを含む9つの設定可能スロットに対応します。有線 USB の G シリーズ（G502 HERO など）も、ボタン取得、スリープ復帰リカバリ、アプリ内ハードウェア **DPI** 調整に対応しています。
- **G102 LIGHTSYNC：** 現在の23機種リストには含まれていません。基本的なスクロール、Pointer Speed、標準ボタンは Universal HID で動作しますが、本体の DPI キーは既定でファームウェア側が処理するため、直接の再割り当ては保証されません。
- **Apple Magic Mouse 2：** 割り当て可能なボタンスロットが **0** であり、macOS がマルチタッチ面をネイティブ制御するため、LinguaX が内部認識したうえでデバイス一覧から意図的に非表示にしています。
- **MX Ergo、G Pro X Superlight、G Pro X Superlight 2：** 23機種リスト外のため **Universal HID** エンジンで動作します（機種固有の拡張スロットなし、スムーズスクロール・Pointer Speed・クリック系のサイドボタン割り当てに対応）。Mac ユーザーが多いため、以下に専用セットアップガイドを掲載しています。

デバイスは VID:PID および Logitech HID++ / BLE 検査で自動検出されます。未認識の派生モデルが既知のレイアウトと一致する場合は、手動のモデル紐づけオプションも利用できます。

## 機種別 Mac セットアップガイド

お使いのマウスに合わせたレシピをお探しですか？

- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — **Actions Ring（`AR`）** を含む8つの設定可能スロット
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) & [MX Master 3](/docs/mouse-plus/models/mx-master-3) — サムボタン（`T`）、サムホイール（`WL/WR`）、MagSpeed（`SM`）を含む7スロット
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) & [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3) — MagSpeed（`SM`）付きコンパクト携帯構成
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) — サイドボタンスクロールと上部 `T` キーを活かすエルゴノミクス縦型構成
- [Logitech G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) & [G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) — G HUB なしの Universal HID セットアップ
- [MX Ergo](/docs/mouse-plus/models/mx-ergo) — Universal HID でのトラックボール設定

## 無線レシーバー、Bluetooth、有線接続

LinguaX は Logi Options+ や G HUB を入れずに、すべての Logitech 接続経路に対応します。

- **Logi Bolt** — MX Master 3S / 4、MX Anywhere 3S、Lift などで採用されている最新セキュアレシーバー。
- **Logitech Unifying** — M720、M585 / M590、旧世代 MX モデルに付属するレシーバー。
- **LIGHTSPEED** — G シリーズ向け低遅延レシーバー（G502 X / G305 は拡張 HID++、G Pro X Superlight / Superlight 2 は Universal HID）。
- **Bluetooth（BLE）** — 対応 Logitech モデルでのフル HID++ サポート、自動スリープ復帰、ディスプレイスリープ中の省電力一時停止に対応。
- **有線 USB** — 任意の有線マウスがそのまま動作し、有線 Logitech G シリーズのボタン取得およびハードウェア DPI 調整にも対応。

メーカー製ソフトを入れずに Logitech Bolt / Unifying レシーバーをペアリング・解除したい場合は、**[ブラウザ版 Logitech ペアリングツール](/tools/pair-logitech-receiver)**（Chrome / Edge 対応）をご利用ください。

**23機種リストにないマウスをお使いですか？** そのまま Universal HID 経由でスムーズスクロール、Pointer Speed、クリック系ボタン割り当てが利用できます。機種プロファイルの追加をリクエストされる場合は、機種名と Diagnostics 出力を [hello@linguax.app](mailto:hello@linguax.app) までお送りください。

## 関連ドキュメント

- [Mac マウス互換性データベース](/tools/mouse-compatibility)
- [Pointer Speed とハードウェア DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [macOS 向け Logi Options+ 代替ガイド](/docs/comparisons/logi-options-plus-alternative-macos)
- [MX Master 3S：Logi Options+ なしの Mac 設定](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)
