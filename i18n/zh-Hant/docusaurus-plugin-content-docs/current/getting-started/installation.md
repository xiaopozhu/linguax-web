---
title: "安裝指南"
description: "不到一分鐘在 macOS 安裝約 10 MB 原生免驅動 App LinguaX：支援 Homebrew Cask 與官網直接下載，含更新與解除安裝步驟。"
keywords:
  - 安裝 LinguaX Mac
  - LinguaX 下載
  - LinguaX Homebrew Cask
  - brew install linguax
  - Mac 滑鼠工具安裝
---

# 安裝指南

LinguaX 是一款經過簽署與 Apple 公證、約 10 MB 的原生 macOS App。它不安裝任何核心延伸功能、廠商驅動程式或獨立背景常駐程式——移除時就像將 App 拖曳進「垃圾桶」一樣乾淨。

兩種安裝方式取得的都是完全相同的通用二進位檔（同時支援 Apple Silicon 與 Intel）。

## 系統需求

- **macOS 13.0（Ventura）或更新版本**（macOS 27.3 的權限說明請參閱[macOS 權限](/docs/troubleshooting/permissions-on-macos#macos-27-3)）
- **Apple Silicon**（M 系列）或 **Intel** Mac
- 下載、Sparkle 更新檢查與授權驗證需使用網路連線
- 不需要廠商驅動程式或核心延伸功能

## 方式一：使用 Homebrew Cask 安裝

如果你使用 [Homebrew](https://brew.sh/)，只需一行指令即可從官方 [`homebrew/cask`](https://github.com/Homebrew/homebrew-cask) 安裝 LinguaX：

```bash
brew install --cask linguax
```

Homebrew 會下載已簽署的 `.zip` 檔案、驗證校驗碼，並自動將 `LinguaX.app` 移至 `/Applications`。

- **更新：**`brew upgrade --cask linguax`（Homebrew 的 autobump 會在每次發布後不久同步 LinguaX 的 Sparkle appcast）
- **解除安裝：**`brew uninstall --cask linguax`

## 方式二：官網直接下載

1. 開啟[下載頁面](/download)並點按 **Download Free**（若想搶先體驗最新功能，也可選擇公開測試版）。
2. 按兩下已下載的 `.zip` 壓縮檔，解壓縮出 `LinguaX.app`（約 10 MB）。
3. 將 `LinguaX.app` 拖曳到「**應用程式**」（Applications）檔案夾。請**不要**直接從 `~/Downloads` 啟動——若 App 不在 `/Applications` 中，macOS App Translocation 可能會干擾權限與自動更新。

## 首次啟動

1. 從 `/Applications` 開啟 **LinguaX**。
2. 確認 macOS 選單列出現 LinguaX 圖示。
3. 接著閱讀[首次啟動](/docs/getting-started/first-run)，授予**輔助使用（Accessibility）**與**輸入監控（Input Monitoring）**權限，並測試你的第一項設定。

:::tip 靜音背景啟動
開啟 **General → General → Launch at Login**，即可在登入後自動背景啟動 LinguaX，不會跳出設定視窗。如果你偏好精簡選單列，可關閉 **Show Menu Bar Icon**——LinguaX 仍會在背景運作，隨時從 Finder 或 Spotlight 重新開啟即可喚出視窗。
:::

## 更新 LinguaX

- **內建更新程式（Sparkle）：**開啟 **General → General → Automatic Updates**，或在系統提示更新時安裝。
- **Homebrew Cask：**執行 `brew upgrade --cask linguax`。
- **手動覆蓋：**從[下載頁面](/download)下載最新版本（若需要回退或取得舊版，請前往[歷史版本下載](/docs/reference/previous-versions)），結束 LinguaX，並覆蓋 `/Applications` 中的 `LinguaX.app`。

所有既有的滑鼠映射、鍵盤快捷鍵與輸入法規則都會在更新後完整保留（儲存於本機，並可選擇透過 iCloud 自動同步）。

## 如果安裝或啟動失敗

- **出現「LinguaX 已損毀」或 Gatekeeper 警告：**請從[下載頁面](/download)重新下載以排除下載不完整的情況，並在開啟前先將 `LinguaX.app` 移入 `/Applications`。
- **每次啟動後權限都重設：**請確認已刪除 `~/Downloads` 中重複的副本，並一律從 `/Applications/LinguaX.app` 啟動。
- **剛發布新版本時 Homebrew Cask 校驗碼不符：**請在 Homebrew 收錄新版本後執行 `brew update && brew install --cask linguax`。

若問題仍持續，請參閱[常見問題排解](/docs/troubleshooting/common-issues)或來信 [hello@linguax.app](mailto:hello@linguax.app)。
