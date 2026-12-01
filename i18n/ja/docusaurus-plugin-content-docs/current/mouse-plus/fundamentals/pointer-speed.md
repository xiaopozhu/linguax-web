---
title: "Pointer Speed とハードウェア DPI"
description: "任意のマウスで使えるデバイス別Pointer Speedに加え、対応LogitechマウスのHID++ハードウェアDPIとSmartShiftをLinguaX内で直接設定できます。"
image: /img/linguax-mouse.png
keywords:
  - マウス ポインタ速度 Mac
  - Logitech ハードウェア DPI Mac
  - デバイス別 マウス速度 Mac
  - Logitech SmartShift Optionsなし Mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Pointer Speed とハードウェア DPI

macOS 標準設定では、接続するすべてのマウスで1つのトラッキング速度スライダーを共有する仕組みになっています。LinguaX の **Mouse → Pointer & Scroll → DEVICE** セクションでは、**ソフトウェア Pointer Speed**（任意のマウスで利用可能・デバイス別に保存）と、**ハードウェア DPI** および **SmartShift**（対応 Logitech マウスで HID++ 経由で直接制御・Logi Options+ や G HUB 不要）を明確に分けて管理できます。

<ThemedImage
  alt={"MX Master 3S 向けに独立した Pointer Speed とハードウェア DPI のスライダーを表示した LinguaX Mouse ワークスペースの Pointer & Scroll → DEVICE"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Pointer Speed・ハードウェア DPI・macOS 設定の違い

これら3つの制御はそれぞれ異なるレイヤーで動作します。違いを理解しておくと、設定同士の意図しない干渉を防げます。

| 設定項目 | 設定場所 | 適用範囲 | 実際に変更される対象 |
| --- | --- | --- | --- |
| **Pointer Speed** | LinguaX **Mouse → Pointer & Scroll → DEVICE**（`0.1` – `5.0`、既定 `1.0`） | **デバイス別**（任意の USB / Bluetooth マウス） | macOS の低レイヤー `HIDMouseAcceleration` トラッキング応答を再起動不要で即時反映 |
| **Hardware DPI** | LinguaX **Mouse → Pointer & Scroll → DEVICE**（対応 Logitech マウスに表示） | **デバイス別**（Logitech HID++：Bluetooth、Bolt、Unifying、Lightspeed、有線 G シリーズ） | マウスセンサー自体のネイティブ DPI 解像度をハードウェア側で直接変更 |
| **macOS ポインタの加速** | macOS **システム設定 → マウス → 詳細…**（macOS 14 Sonoma 以降） | macOS 全体 | macOS ネイティブのカーソル加速カーブをオン／オフ |

:::important Pointer Speed は「加速オフ」スイッチではありません
**Pointer Speed** は macOS 標準の「軌跡の速さ」より広い範囲でトラッキング応答を調整しますが、それ単体で macOS のポインタ加速カーブを無効化するものではありません。リニアな 1:1 追従を求める場合は、[Mac でマウス加速を無効にする方法](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)をご覧ください。
:::

## デバイス別 Pointer Speed

接続したマウスごとに **Pointer Speed** の値が自動で個別保存されます。

- デスク用の高速なマウスと持ち運び用のマウスそれぞれに好みの速度を記憶でき、マウスが接続された瞬間に手動切替なしで設定が適用されます。
- スライダーを動かすとアプリ再起動なしで即座に反映されます。
- **同一モデルに関する注意：** まったく同じマウス機種（USB / BLE の VID:PID が同一）を2台使う場合は、同じデバイスプロファイルを共有します。

```mermaid
flowchart TD
    C["マウスが接続またはスリープ復帰"] --> E{"このデバイスの保存済み<br/>プロファイルがある？"}
    E -- はい --> A["保存済み Pointer Speed を適用<br/>+ 対応時は Logitech ハードウェア DPI を復元"]
    E -- いいえ --> D["既定の Pointer Speed 1.0 を適用<br/>& デバイス現在の DPI を維持"]
    A --> W["準備完了 — 再起動不要で即時反映"]
    D --> W
```

## Logitech ハードウェア DPI（無線および有線 G シリーズ）

対応する Logitech マウスでは、**Pointer & Scroll → DEVICE** の **Pointer Speed** のすぐ下に独立した **DPI** スライダーが表示されます。

- **対応接続方式：** **Bluetooth**、**Bolt / Unifying / LIGHTSPEED** レシーバー、および **有線 USB の Logitech G シリーズ**（G502 HERO など）で動作します。
- **スリープ復帰リカバリ：** macOS のスリープ復帰、Easy-Switch チャンネル切り替え、レシーバー再接続のあとでも、保存した DPI が自動で再適用されます。
- **ハードウェア既定値へのリセット：** **ACTIONS** にある **Reset Defaults** をクリックすると、対応 Logitech マウスが報告するハードウェア既定 DPI に戻ります。

### 調整のコツ：ハードウェア DPI と Pointer Speed をきれいに組み合わせる

1. マウスがハードウェア **DPI** に対応している場合は、まずディスプレイ環境に合わせて **DPI を先に設定** します（例：27 インチ 4K / 5K ディスプレイでは `1,000` – `1,600` DPI、MacBook 本体画面では `800` – `1,200` DPI）。
2. 最初は **Pointer Speed** を `1.0` のままにしておき、細かな感触の微調整が必要なときだけ少し上下させてください。

## Logitech SmartShift（Toggle Scroll Wheel Mode）

電磁式 MagSpeed / SmartShift ホイールを搭載する対応 Logitech マウス（MX Master 3 / 3S / 4、MX Anywhere 3 / 3S など）では、Logi Options+ なしで **ラチェット**（段階あり）と **フリースピン** を直接切り替えられます。

1. **Mouse** を開き、割り当てたいボタン（通常はホイール後方の `SM` スクロールモードスロット、または任意のサイドボタン）をクリックします。
2. ジェスチャー（例：`Click`）を選び、Action メニューから **Toggle Scroll Wheel Mode** を選択します。

## 関連ドキュメント

- [Mac でマウス加速を無効にする方法](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)
- [スムーズスクロール](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [デバイス互換性](/docs/mouse-plus/device-compatibility)
- [マウスのトラブルシューティング](/docs/troubleshooting/mouse-issues)
