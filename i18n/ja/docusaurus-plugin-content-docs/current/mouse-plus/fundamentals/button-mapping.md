---
title: "ボタン・サイドボタン割り当て"
description: "マウスのサイドボタン、サムボタン、ホイールチルト、Logitech拡張キーにmacOS操作、ショートカット、Appleショートカット、SmartShift、Modifier Holdを割り当てます。"
image: /img/linguax-mouse-settings.png
keywords:
  - マウスボタン 割り当て macOS
  - サイドボタン 割り当て Mac
  - MX Master サムボタン Mac
  - マウス Modifier Hold プッシュトゥトーク
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# ボタン・サイドボタン割り当て

macOS 標準状態では、マウスの追加ボタンのほとんどが活かされません。LinguaX の **Mouse** ワークスペースでは、マウス図上でハイライトされたボタンスロットをクリックするだけで、サイドボタン、ミドルクリック、サムボタン、ホイールチルト、機種固有キーを実用的な macOS 操作へ割り当てられます。

## 統一されたボタンスロット名

LinguaX ではハードウェアやドライバごとに番号が変わる生のボタン番号ではなく、一貫したスロット名を採用しています。誤操作によるロックアウトを防ぐため、プライマリの **左クリック** と **右クリック** は意図的に設定対象外となっています。

| スロット | 物理コントロール | 対応マウス | 対応ジェスチャー |
| --- | --- | --- | --- |
| `M` | ミドルボタン（ホイールクリック） | 全マウス | フルジェスチャー対応 |
| `S1` – `S4` | サイドボタン（戻る／進む／追加サイドキー） | サイドボタン搭載マウス | フルジェスチャー対応 |
| `T` | サムレストボタン（MX Master）または上部 DPI／速度キー（Logi Lift、M850 L） | 認識済み Logitech モデル | フルジェスチャー対応（サムボタン長押しは Logitech HID++ 必須） |
| `SM` | ホイール後方のスクロールモード切替キー | MX Master および MX Anywhere シリーズ | フルジェスチャー対応 |
| `WL` / `WR` | 水平サムホイール（MX Master 3 / 3S / 4）またはホイールチルト左右（M720、G502 など） | 対応 Logitech モデル | **クリックのみ**（未割り当てのチルトは倒し続けると連続スクロール） |
| `AR` | Actions Ring ボタン | MX Master 4 | フルジェスチャー対応 |
| `G7` / `G8` / `G9` | 追加 G キー | G502 X / HERO / Proteus Spectrum | フルジェスチャー対応 |
| `Extra 1` – `Extra 5` | 追加メーカー独自ボタン | 対応多ボタンモデル | 機種依存 |

お使いのマウスの対応スロットは[Mac マウス互換性データベース](/tools/mouse-compatibility)で確認できます。

## 利用できるアクションカテゴリ

左側でボタンスロットを選び、中央カラムのジェスチャー行をクリックして、右側からアクションを選択します。

- **System Features & Apps & Windows** — Mission Control、Launchpad、デスクトップを表示、コントロール／通知センター、ダークモード、画面ロック、ステージマネージャ、ウィンドウ操作、**Open Application**。
- **Document Editing & Finder Actions** — コピー／ペースト／取り消しコマンド、Finder ナビゲーション、**Empty Trash**、素早いファイル操作。
- **Screenshot & Recording** — クリップボードコピー版を含む macOS ネイティブのスクリーンショット操作。
- **Tabs & Navigation** — 戻る、進む、タブ切り替え、ページ移動。
- **Gestures & Scrolling** — macOS ネイティブのトラックパッドジェスチャー遷移を使った滑らかな **Switch Space Left / Right**、**Trackpad Zoom**（割り当てたボタンを押しながらホイール回転）、および **Scroll Left / Scroll Right**。
- **Developer** — **Inspect Element**、**Hard Refresh**、**Copy File Path**、**Open Terminal Here**。
- **Media Control** — 再生／一時停止、次／前のトラック、音量アップ／ダウン、ミュート。
- **Automation** — macOS の「ショートカット」アプリで作った任意の **Apple Shortcut** を実行。
- **Toggle Scroll Wheel Mode** — 対応 Logitech マウスでラチェットとフリースピン（SmartShift）を切り替え。
- **Keyboard Shortcut** — `Fn` コンボ（`Fn + Space` など）、単体の **Delete（`⌫`）/ Forward Delete（`⌦`）**、すでに割り当て済みのシステムショートカット、さらに **左右区別付きの Command / Option / Control / Shift** を含む任意のキー組み合わせを記録可能。記録を消すときは `×` をクリックします。
- **Modifier Hold** *（専用ジェスチャー行）* — マウスボタンを押している間だけ `Fn (Globe)` または任意の **左右** `Command`、`Control`、`Shift`、`Option` キーを押し続けます。

```mermaid
flowchart TD
    P["ボタンスロットとジェスチャーを選択"] --> A{"アクションカテゴリ"}
    A --> SYS["System / Apps & Windows /<br/>Finder / Screenshot / Developer"]
    A --> NAV["Tabs & Navigation /<br/>Gestures & Scrolling / SmartShift"]
    A --> MED["Media Control ＆<br/>Apple Shortcuts"]
    A --> KS["Keyboard Shortcut<br/>Fn・Delete・左右修飾キー対応"]
    A --> MH["Modifier Hold 行<br/>Fn または左右 ⌘ ⌥ ⌃ ⇧"]
    MH -. 押下と解放に連動 .-> PTT["プッシュトゥトーク＆片手修飾キー操作"]
```

<ThemedImage
  alt={"MX Master 3S のボタンスロット、Side 2 ジェスチャー、展開された Action メニュー（System Features、Apps & Windows、Gestures & Scrolling、Developer、Media Control、Automation、Toggle Scroll Wheel Mode、Keyboard Shortcut）を表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

:::note AppleScript と入力ソース切り替えの場所
- **Custom Script (AppleScript)** は **Keyboard** ワークスペースで設定します — [AppleScript と Apple ショートカット](/docs/keyboard/applescript-and-shortcuts)を参照してください。
- **入力ソースの直接切り替え** は **Input Sources → Shortcuts** で設定します — [アプリ＆Web サイトルール](/docs/input-source/app-and-website-rules)を参照してください。
:::

## Modifier Hold（プッシュトゥトークと修飾キー操作）

ボタンに **Modifier Hold** を選ぶと、ボタンを押した瞬間に指定した修飾キーが入力され、離した瞬間に解放されます。

- **音声入力／プッシュトゥトーク：** macOS 音声入力や Typeless では **Fn** を選び、他の音声ツールで指定キーがある場合は **Right Option** などの修飾キーを選びます。詳しくは[マウスボタンでプッシュトゥトーク音声入力](/docs/push-to-talk/push-to-talk-voice-typing-mac)をご覧ください。
- **片手ショートカット：** サイドボタンに **Left Command** や **Left Shift** を割り当てると、片手でリンクの `⌘`-クリックや項目範囲の `⇧`-選択ができます。
- **ボタン単位で排他：** `Modifier Hold` を保存すると、同じボタンの他ジェスチャーは置き換えられるため、押下・解放の遅延がゼロになります。

## Test Gestures で確認する

割り当てを変更したら、**Mouse** ワークスペース左カラムの **Test Gestures** をクリックして期待通りに反応するか確認します。ボタンが認識されない場合は、すぐ下の **Buttons or scrolling not working?** をクリックするか[他ツールとの競合](/docs/troubleshooting/conflicts-with-other-tools)を確認してください。

## 関連ドキュメント

- [ジェスチャー割り当て](/docs/mouse-plus/fundamentals/gesture-mapping)
- [macOS でマウスサイドボタンを割り当てる方法](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [ショートカットとホットキー](/docs/concepts/shortcut-and-hotkeys)
