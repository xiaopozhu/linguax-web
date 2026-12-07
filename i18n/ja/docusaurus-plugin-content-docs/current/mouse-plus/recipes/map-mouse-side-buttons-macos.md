---
title: "Mac マウスサイドボタン割り当て（Logi Options+不要）"
sidebar_label: サイドボタンを割り当てる
description: "Logi Options+不要でMacの任意のUSB/Bluetoothマウスのサイドボタン・サムボタン・チルトを再割り当て。戻る/進む、Spaces、ショートカット、アプリ別設定に対応。30日間無料お試し。"
image: /img/linguax-mouse-settings.png
keywords:
  - マウス サイドボタン 割り当て macOS
  - macOS マウスボタン 再割り当て
  - Mac マウスボタン 設定 方法
  - MX Master サイドボタン 割り当て Mac
  - macOS マウス ジェスチャー 設定
  - Logitech サイドボタン Mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'macOS でどんなマウスでもサイドボタンを割り当てられますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。基本的なサイドボタン割り当て、スムーズスクロール、Pointer Speed はドライバ不要で任意の USB / Bluetooth マウスで動作します。さらに23の認識済みモデル（Logitech MX Master、MX Anywhere、G502、M720、M750、M850 L、Lift など）では、インタラクティブなボタン図、追加スロット、HID++ ハードウェア制御も利用できます。'}},
    {'@type': 'Question', name: 'macOS ではなぜ既定でマウスサイドボタンが動かないのですか？', acceptedAnswer: {'@type': 'Answer', text: 'macOS 標準設定には左右クリックと基本スクロール以外の追加ボタン設定がないためです。メーカー純正ソフトは自社製品のみ対応でアカウントや重い常駐プロセスを求めることがありますが、LinguaX は約10 MBの単一ネイティブアプリでメーカーを問わず対応します。'}},
    {'@type': 'Question', name: 'MX Master のサイドボタン割り当てに Logi Options+ は必要ですか？', acceptedAnswer: {'@type': 'Answer', text: 'いいえ。LinguaX は Bluetooth および Bolt / Unifying HID++ 経由で MX Master 2S / 3 / 3S / 4 と直接通信するため、Logi Options+ なしでサイドボタン、サムボタン、Scroll Mode、サムホイール、ハードウェア DPI、SmartShift を制御できます。'}},
    {'@type': 'Question', name: 'Mac でマウスボタンの長押しやスワイプジェスチャーは使えますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。ほとんどのボタンで Click、Double-Click、0.5秒 Long Press、4方向の Directional Drag（Release / Threshold / Interval）、Modifier Hold に対応します。サムボタン（T）長押しは認識済み Logitech HID++ マウスが必要で、ホイールチルトスロット（WL/WR）は Click のみ対応です。'}},
    {'@type': 'Question', name: 'スリープ復帰や Bluetooth 再接続後も割り当ては維持されますか？', acceptedAnswer: {'@type': 'Answer', text: 'はい。Bluetooth マウスはスリープ復帰や Easy-Switch 切替後も LinguaX を再起動せず自動で回復し、有線 Logitech G シリーズの割り当ても復帰時に正常復旧します。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'macOS でマウスサイドボタンを割り当てる方法',
  description: 'ドライバ不要の LinguaX を使い、任意の USB / Bluetooth マウスのサイドボタン・サムボタン・ホイールチルトを macOS で再割り当てする手順です。',
  totalTime: 'PT3M',
  step: [
    {'@type': 'HowToStep', name: 'LinguaX をインストールして権限を許可する', text: '約10MBのネイティブMacアプリ LinguaX をインストールし、General → Permissions で Accessibility と Input Monitoring を許可します。'},
    {'@type': 'HowToStep', name: 'Mouse を開いてボタンスロットを選ぶ', text: '左サイドバーで Mouse を開き、マウス図の対象スロット（Side 1–4、Middle、Thumb、Scroll Mode、WL/WR、AR、G7–G9）をクリックします。'},
    {'@type': 'HowToStep', name: 'ジェスチャーとアクションを選ぶ', text: 'Click、Double-Click、Long Press、Directional Drag、Modifier Hold のいずれかを選び、System Features、アプリ起動、Media Control、Keyboard Shortcut、Apple Shortcut、Toggle Scroll Wheel Mode などを割り当てます。'},
    {'@type': 'HowToStep', name: 'Test Gestures で検証する', text: 'Save をクリックし、左側の Test Gestures で反応を確認してから日常のアプリで使います。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Mac でマウスサイドボタンを割り当てる

macOS は標準状態ではマウスの追加ボタンをほとんど認識しません。LinguaX を使えば、メーカー製ドライバもカーネル拡張もアカウント登録もなしで、**あらゆる USB / Bluetooth マウス** のサイドボタン、ミドルクリック、サムボタン、ホイールチルト、機種固有キーを再割り当てでき、アプリ別カスタマイズも可能です。

## 対応するボタンとアクション

- **名前付きスロット：** `Middle (M)`、`Side 1–4 (S1–S4)`、`Thumb (T)`、`Scroll Mode (SM)`、`Wheel Tilt / Thumb Wheel (WL/WR)`、MX Master 4 の `Actions Ring (AR)`、G502 モデルの `G7 / G8 / G9`、`Extra 1–5`。（基本機能は任意の USB / Bluetooth マウスで動作し、拡張ボタン図と追加スロットは23の認識済みモデルに対応します。）
- **1ボタンあたりのジェスチャー：** **Click**、**Double-Click**、**Long Press**（0.5秒・`Thumb` 長押しは Logitech HID++ 必須）、**Drag Up / Down / Left / Right**（**Release / Threshold / Interval**）、および排他的な **Modifier Hold**（`Fn` または左右 `⌘ ⌥ ⌃ ⇧`）。`WL/WR` は **Click** のみ対応です。
- **アクションカテゴリ：** **System Features**、**Apps & Windows**（Open Application を含む）、**Document Editing**、**Finder Actions**、**Screenshot & Recording**、**Tabs & Navigation**、**Gestures & Scrolling**（Switch Space、Trackpad Zoom、Scroll Left/Right）、**Developer**、**Media Control**、**Automation**（Apple ショートカット）、**Toggle Scroll Wheel Mode**（SmartShift）、および **Keyboard Shortcut**（`Fn` コンボ、単体 `Delete` / `Forward Delete`、左右修飾キー対応）。

## ステップバイステップの設定手順

1. **General → Permissions** で **Accessibility** と **Input Monitoring** を許可します。
2. 左サイドバーで **Mouse** を開き、マウス図の対象ボタンスロットをクリックします。
3. **APP SCOPE** で **Global** または特定アプリを選択します。
4. ジェスチャー行（まずは **Click** から始めるのがおすすめです）をクリックし、右側のドロップダウンからアクションを選んで **Save** をクリックします。
5. 左側の **Test Gestures** をクリックし、ボタン押下がきれいに認識されることを確認します。

<ThemedImage
  alt={"MX Master 3S のスロット、APP SCOPE バー、Side 2 ジェスチャー、展開された Action メニューを表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## 実用的なサイドボタン活用レシピ6選

まずは毎分の手の移動を減らせる1〜2個の設定から始めるのがおすすめです。

| 用途 | スロット＆ジェスチャー | アクション |
| --- | --- | --- |
| **ブラウジング＆Finder** | `S1 · Click` / `S2 · Click` | **Tabs & Navigation → Back / Forward** |
| **ウィンドウ＆Space 切り替え** | `S2 · Drag Left / Right`（または `T · Drag`） | **Gestures & Scrolling → Switch Space Left / Right** |
| **一覧俯瞰** | `T · Click` または `M · Click` | **System Features → Mission Control** |
| **開発者向けショートカット** | `S2 · Long Press`（0.5秒） | **Developer → Copy File Path** または **Open Terminal Here** |
| **プッシュトゥトーク音声入力** | `S1 · Modifier Hold` | **Fn**（音声入力 / Typeless）または **Right Option** |
| **デザインキャンバスズーム** | `M` または `S2` + ホイール | **Gestures & Scrolling → Trackpad Zoom**（押しながらスクロール） |

異なるマウス機種ごとに自動で独立したボタンプロファイルが保存されます（まったく同じ機種2台では1つのプロファイルを共有します）。左側の **Import / Export** で設定をバックアップ・共有できるほか、**iCloud** 経由で複数の Mac 間に自動同期することもできます。

## うまく動かないときのクイックチェック

- **General → Permissions** で **Accessibility** と **Input Monitoring** が **Granted** になっているか確認します（macOS 27.3 以降の場合は[macOS 27.3 の注意点](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照してください）。
- ほかのマウスユーティリティ（Logi Options+、BetterMouse、Mac Mouse Fix、SteerMouse）が同じボタンを取り合っている場合は、**Test Gestures** のすぐ下にある **Buttons or scrolling not working?** をクリックするか[他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を確認してください。

## よくある質問

### macOS でどんなマウスでもサイドボタンを割り当てられますか？

はい。スムーズスクロール、Pointer Speed、標準的なクリック系ボタン割り当てはドライバ不要で任意の USB / Bluetooth マウスで動作します。認識済みモデル（Logitech MX Master、MX Anywhere、G502、M720、M750、M850 L、Lift など計23機種）では、インタラクティブな図や追加スロット、HID++ ハードウェア制御も利用できます。

### MX Master のサイドボタン割り当てに Logi Options+ は必要ですか？

いいえ。LinguaX は Bluetooth および Bolt / Unifying HID++ 経由で MX Master 2S / 3 / 3S / 4 と直接通信するため、Logi Options+ なしでサイドボタン、サムボタン、Scroll Mode、サムホイール、ハードウェア DPI、SmartShift を制御できます。詳しくは[MX Master 3S：Logi Options+ なしの Mac 設定](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)をご覧ください。

### Mac でマウスボタンの長押しやスワイプジェスチャーは使えますか？

はい。ほとんどのボタンで Click、Double-Click、0.5秒 Long Press、4方向ドラッグに対応します。サムボタン（`T`）長押しは認識済み Logitech HID++ モデルが必要で、`WL/WR` は Click のみ対応です。

### スリープ復帰や Bluetooth 再接続後も割り当ては維持されますか？

はい。Bluetooth デバイスおよび有線 Logitech G シリーズマウスは、macOS のスリープ復帰後も LinguaX を再起動せずに自動で回復します。

## はじめる

LinguaX はアカウント登録・行動テレメトリなしの **30日間無料トライアル** で試せます。気に入れば **3台まで使える $9.9 一括払い**（サブスクリプションなし）で購入できます。

**[LinguaX をダウンロード](/download)** して、30日間無料でマウスボタンを再割り当てしましょう。

## 機種別のサイドボタン設定ガイド

- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — **Actions Ring（`AR`）** を含む8スロット
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) & [MX Master 3](/docs/mouse-plus/models/mx-master-3) — サムボタン＆サムホイール付き7スロット
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) & [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3) — コンパクト携帯構成
- [Logitech G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) & [G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) — Universal HID サイドボタン設定
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) & [MX Ergo](/docs/mouse-plus/models/mx-ergo) — エルゴノミクス縦型・トラックボール設定

## 関連ドキュメント

- [ボタン・サイドボタン割り当て](/docs/mouse-plus/fundamentals/button-mapping)
- [ジェスチャー割り当て](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse 概要](/docs/mouse-plus/overview)
- [マウスボタンでプッシュトゥトーク音声入力](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [macOS 向け Mac Mouse Fix 代替ガイド](/docs/comparisons/mac-mouse-fix-alternative-macos)
- [開発者向けセットアップ](/docs/getting-started/setup-for-developers)
