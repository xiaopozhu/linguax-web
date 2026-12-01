---
title: "開発者向けセットアップ"
description: "開発者向けのLinguaX実践設定。スムーズスクロールのアプリ別制御、Space・ターミナル向けマウス操作、開発用入力ソースルール、AIx活用法を紹介します。"
keywords:
  - Mac マウス設定 開発者
  - IDE 入力ソース 自動切り替え Mac
  - 開発者 マウス割り当て Mac
  - macOS コーディング マウスショートカット
---

# 開発者向けセットアップ

開発者は1日中、IDE、ターミナル、ドキュメントや PR が並ぶブラウザ、チームチャットの間を行き来します。このブループリントでは、操作の一貫性を保ち、コードエディタではキレのあるスクロールを維持しつつ、ターミナルで誤って日本語入力のままコマンドを打つストレスをなくす LinguaX 設定を紹介します。

## 推奨構成の全体像

```mermaid
flowchart TD
    S(["開発者ワークフロー"]) --> M["1. Mouse: Smooth Scroll + IDE/ターミナルではアプリ別オフ<br/>+ サイドボタンで Spaces・戻る/進む・ファイルパスコピー"]
    M --> K["2. Keyboard: 定型文ペースト & AppleScript テンプレート<br/>Copy Current Path / Clear Pasteboard"]
    K --> I["3. Input Sources: IDE とターミナルは ASCII 固定<br/>+ Docs / GitHub / チャット向けブラウザドメインルール"]
    I --> A["4. 任意 AIx: 英語ドキュメント翻訳 & PR レビュー推敲"]
```

## 1. コード・差分・Spaces 向けに Mouse を設定する

左サイドバーで **Mouse** を開きます。

1. **スクロール：** **Pointer & Scroll → SMOOTH SCROLL** で **Smooth Scroll** を有効にし、ブラウザやドキュメントを快適に閲覧できるようにします。IDE やターミナルでは1行ずつのきびきびしたスクロールを好む場合は、**APP SCOPE** で対象アプリを選び、グローバルのスムーズスクロールを有効にしたままそのアプリだけ Smooth Scroll を **オフ** にします。
2. **Pointer Speed とハードウェア DPI：** **Pointer & Scroll → DEVICE** で **Pointer Speed** を調整します（マウスごとに保存されます）。対応する Logitech マウス（G502 HERO などの有線 Logitech G モデルを含む）では、すぐ下にある独立した **DPI** スライダーをディスプレイ解像度に合わせて調整してください。
3. **サイドボタン＆ジェスチャー構成：** 半日で指に馴染む最小限・高頻度の割り当てから始めるのがおすすめです。

| スロット＆ジェスチャー | 推奨アクション | 導入効果 |
| --- | --- | --- |
| `S1 · Click` / `S2 · Click` | **Back** / **Forward** | ブラウザのドキュメント、GitHub PR、IDE の定義ジャンプ履歴を素早く往復 |
| `S2 · Long Press`（0.5秒） | **Developer → Copy File Path** または **Open Terminal Here** | スクリプト不要で使える開発者向け内蔵プリセット |
| `T · Drag Left / Right`（または `S1 · Drag`） | **Switch Space Left / Right** | IDE・ターミナル・ブラウザ間の macOS Space 移動をスムーズに |
| `T · Click`（または `M · Click`） | **Mission Control** | マルチディスプレイ全体のウィンドウを一瞬で俯瞰 |
| `WL / WR`（またはサムホイール） | 横スクロール（未割り当て既定）または **Scroll Left / Right** | 横長のコード差分、ログ、スプレッドシートを快適に移動 |
| `S1 · Modifier Hold`（任意） | **Fn**（音声入力用）または **Left Command** | コミットメモや AI プロンプトのプッシュトゥトーク、または片手 `⌘`-クリック |

設定を終えたら、左側の **Test Gestures** で各割り当てが確実に反応するか確認します。

## 2. 効果の高い Keyboard 自動化を2つ追加する

**Keyboard** を開き、プロジェクトをまたいで繰り返す作業を **+ Add** で登録します。

- **Paste Preset Text：** ステージング環境の URL、診断用 SQL、定型ヘッダーなどのスニペットをショートカットに割り当てます。
- **Custom Script (AppleScript)：** **Automation** にある内蔵テンプレート **Copy Current Path** や **Clear Pasteboard** を有効にします（初回実行時は Finder / System Events に対する macOS の **オートメーション** 確認を許可してください）。
- **単体の Delete（`⌫`）/ Forward Delete（`⌦`）：** 65% キーボードなどのコンパクト配列をカスタマイズする際、トリガーと出力キーのどちらにも指定できます。

## 3. コーディング向けに Input Sources を固定する

英語と日本語（または中国語・韓国語など）を併用している場合は、**Input Sources** を開きます。

1. **Source Settings** で **Automatic Switching** をオンにし、**Default Source** を `ABC`（またはお使いの ASCII 配列）に設定します。
2. IME がオンになってほしくない開発アプリと、日本語で返信するチャットアプリに **App Rules** を追加します。

| アプリ | 入力ソース | 補足 |
| --- | --- | --- |
| Cursor / VS Code / Xcode / JetBrains 系 IDE | `ABC` | コード入力や Vim モードでの全角誤入力を防止 |
| Ghostty / Terminal / iTerm2 / Warp | `ABC` | ターミナルに切り替えるたび CLI 入力を常にクリーンに維持 |
| WeChat / DingTalk / Slack / メッセージ | 普段使うチャット用 IME | 切り替え不要ですぐ返信可能 |

3. 言語が混在するブラウザタブ向けに **Web Rules** を追加します（Safari、Chrome、Edge、Brave、Opera、Arc に対応・**Firefox は非対応**）。

| ドメイン | 入力ソース | マッチングの挙動 |
| --- | --- | --- |
| `github.com` | `ABC` | 完全一致に加え、親ドメインフォールバックで `gist.github.com` などのサブドメインにも適用 |
| `localhost` | `ABC` | ローカル開発プレビューを常に ASCII に維持 |
| 社内 Wiki / 課題管理ツール | チームで使う言語 | ブラウザの既定 App Rule を自動で上書き |

4. 任意：同じタブ内で2言語を混在入力する場面向けに、**Input Sources → Shortcuts** で入力ソースへの直接ジャンプキーを割り当てておくと便利です。

## 4. 任意：PR とドキュメント読解に AIx を組み合わせる

英語ドキュメントを読む機会や英語で PR 説明・Issue を書く機会が多い場合は、**AIx → Actions** を開いて **Translate**（**Automatic** 設定）と **Polish** をクイックメニューの上部にピン留めします。ログ選択時にメニューが出ないよう、**AIx → Service** でターミナルアプリを除外リストに入れておくと快適です。

## 5分間の動作確認

1. 長い Web ページ（スムーズ）と IDE（アプリ別オフ設定時：きびきび）の両方でスクロール感触を確認します。
2. 割り当てたサイドボタンをすべて試し、Space 切り替えと戻る／進むが動くことを確認します。
3. IDE → ブラウザのドキュメントタブ → チームチャットの間を切り替え、入力ソースが毎回追従することを確認します。

## 関連ドキュメント

- [アプリ別上書き設定](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [ショートカットとホットキー](/docs/concepts/shortcut-and-hotkeys)
- [AppleScript と Apple ショートカット](/docs/keyboard/applescript-and-shortcuts)
- [アプリ＆Web サイトルール](/docs/input-source/app-and-website-rules)
- [AIx テキストアクション](/docs/aix/overview)
