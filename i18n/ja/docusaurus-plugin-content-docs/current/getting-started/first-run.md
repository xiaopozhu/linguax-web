---
title: "初回セットアップ"
description: "LinguaXの初回セットアップガイド。macOSの権限付与、スムーズスクロール調整、ボタン割り当てテスト、最初のルール作成まで5分で完了します。"
image: /img/linguax-permissions.png
keywords:
  - LinguaX 初回設定
  - LinguaX セットアップガイド
  - Mac マウスアプリ 権限
  - linguax macos 27.3 権限
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 初回セットアップ

この5分間のウォークスルーでは、設定を詰め込みすぎずに LinguaX を macOS 上でスムーズに使い始める手順を案内します。まずは権限の許可と、使いたいモジュールごとの「最初の1設定」から始めましょう。`Mouse`、`Input Sources`、`Keyboard`、`AIx` はすべて独立して動作します。

## 初回セットアップの流れ

```mermaid
flowchart TD
    A["/Applications から LinguaX を起動"] --> B["メニューバーにアイコンが表示される"]
    B --> C["General → Permissions<br/>Accessibility と Input Monitoring を許可"]
    C --> D{"最初に設定したい機能は？"}
    D --> M["Mouse: Smooth Scroll +<br/>サイドボタン割り当てを1つ"]
    D --> I["Input Sources: App Rule 1件 +<br/>Web Rule 1件"]
    D --> K["Keyboard / AIx:<br/>ショートカット1件 または Quick Test"]
    M --> V["Test Gestures で動作確認"]
    I --> V
    K --> V
```

## ステップ 1：アプリケーションフォルダから起動する

1. `/Applications` から **LinguaX** を開きます。
2. macOS のメニューバーに LinguaX アイコンが表示されることを確認し、クリックしてメインウィンドウを開きます。

<ThemedImage
  alt={"システムステータスアイコンの横に LinguaX のマウスアイコンが表示された macOS メニューバーの模式図"}
  sources={{
    light: useBaseUrl('/img/linguax-menubar-icon.svg'),
    dark: useBaseUrl('/img/linguax-menubar-icon-dark.svg'),
  }}
  width="720"
/>

## ステップ 2：macOS の権限を許可する

1. LinguaX の左サイドバーで **General → Permissions** を開きます。
2. **Accessibility**（アクセシビリティ）と **Input Monitoring**（入力監視）それぞれの **Open Settings** をクリックし、macOS のシステム設定で **LinguaX** をオンにします。
3. LinguaX に戻ると、両方のカードが自動的に **Granted** に変わります（オンにした直後も Required のままの場合は、LinguaX を一度終了して再起動してください）。

- **Accessibility** は、マウスイベントのフック、スムーズスクロール、Pointer Speed、ショートカット送信、Web ルール用のブラウザ URL 取得、AIx の選択テキスト読み取りを有効にします。
- **Input Monitoring** は、HID デバイスの認識とボタン／ショートカットの取得を有効にします。
- アプリ単位の入力ソース切り替えは Accessibility なしでも動作しますが、Web サイトのドメインルールには Accessibility が必要です。

:::note macOS 27.3 以降をお使いの場合
macOS 27.3 では、LinguaX のアクセシビリティ権限は **システム設定 → プライバシーとセキュリティ → System & App Protection Override** で付与します（新しいアクセシビリティ一覧は支援技術専用となっています）。**+** をクリックして `/Applications/LinguaX.app` を選び、Choose Apps ではなく **Override System Protections** を選択してください。詳しい手順は[macOS の権限設定](/docs/troubleshooting/permissions-on-macos#macos-27-3)を参照してください。
:::

<ThemedImage
  alt={"Accessibility と Input Monitoring の両方が Granted と表示された LinguaX General → Permissions 画面"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## ステップ 3：Mouse で最初の効果を確認する

左サイドバーで **Mouse** を開きます。3カラム構成になっており、左にデバイス図、中央にボタンジェスチャー、右に **Pointer & Scroll** が並びます。

1. **Pointer & Scroll → SMOOTH SCROLL** で **Enabled** をオンにし、長い Web ページやドキュメントをスクロールして感触を確かめます（`⌘`、`⌥`、`⌃`、`⇧`、`Fn` のいずれかを押している間はズーム操作のため一時的にスムーズスクロールが停止します）。
2. マウス図のボタンマーカー（例：`S2`）をクリックし、**Click** を選んで **Mission Control** や **Back** など使用頻度の高いアクションを1つ割り当てます。
3. 左側の **CONFIGURATION** の下にある **Test Gestures** をクリックし、ボタン押下が正しく認識されることを確認します。

<ThemedImage
  alt={"MX Master 3S のボタンスロット、Side 2 のジェスチャー一覧、Pointer & Scroll コントロールを表示した LinguaX Mouse ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## ステップ 4：Input Sources を試す（任意）

複数の言語を入力する場合は、左サイドバーで **Input Sources** を開きます。

1. 右側の **Source Settings** カラムで **Automatic Switching** をオンにし、**Default Source**（例：`ABC`）を選択します。
2. **App Rules** を開いて **+ Add** をクリックし、メインのエディタやチャットアプリに好みの入力ソースを紐づけます。
3. **Web Rules** を開いて **+ Add** をクリックし、よく開くドメイン（例：`google.com` → `ABC`）を1件追加します。ドメインルールは Safari、Chrome、Edge、Brave、Opera、Arc に対応しています（Firefox は非対応）。
4. それらのアプリやタブを行き来し、キーボード入力ソースが自動で追従することを確認します。

<ThemedImage
  alt={"App Rules と Automatic Switching がオンの Source Settings を表示した LinguaX Input Sources ワークスペース"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

## ステップ 5：Keyboard と AIx を試す（任意）

- **Keyboard：** 左サイドバーで **Keyboard** を開き、**+ Add** をクリックしてシステム設定、アプリ起動、定型文ペースト、Apple ショートカット、または AppleScript テンプレートにグローバルショートカットを割り当てます（初回実行時に macOS の **オートメーション（Automation）** 確認が出た場合は許可してください）。
- **AIx：** **AIx → Service** を開いて **LinguaX AI** または **Your API** を選び、テキスト転送の同意内容を確認・承認したあと、**AIx → Overview → Quick Test** で短い文章を試します。
- **起動時の動作：** **General → General** を開き、**Launch at Login** の有効化や、**Show Action Feedback** / **Show Menu Bar Icon** の表示有無を設定します。

## 次に読むガイド

- [クイックツアー](/docs/getting-started/quick-tour) — 5つのサイドバー画面を5分でチェック
- [Mouse 概要](/docs/mouse-plus/overview) — スムーズスクロール、ジェスチャー、ハードウェア DPI、アプリ別上書き
- [アプリ＆Web サイトルール](/docs/input-source/app-and-website-rules) — ドメイン照合と優先順位の詳細
- [AIx テキストアクション](/docs/aix/overview) — 内蔵アクション、カスタムプロンプト、プライバシー管理
- [よくある問題](/docs/troubleshooting/common-issues) — 動作しないときのクイック診断
