---
title: "首次啟動"
description: "LinguaX macOS 首次啟動設定：授予輔助使用與輸入監控權限、調整平滑捲動、測試按鍵映射，並建立第一條輸入法規則。"
image: /img/linguax-permissions.png
keywords:
  - LinguaX 首次啟動
  - LinguaX 設定指南
  - Mac 滑鼠 App 權限
  - LinguaX macOS 27.3 權限
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 首次啟動

這份五分鐘指南能讓 LinguaX 在 macOS 上乾淨順暢地運作，無須一次做過多設定。先完成權限授權，再針對你關心的模組建立第一個立即可見的成果——**Mouse**、**Input Sources**、**Keyboard** 與 **AIx** 全部都能獨立運作。

## 首次設定流程一覽

```mermaid
flowchart TD
    A["從 /Applications 啟動 LinguaX"] --> B["選單列出現圖示"]
    B --> C["General → Permissions<br/>授予輔助使用與輸入監控權限"]
    C --> D{"你想先設定哪一項？"}
    D --> M["Mouse：平滑捲動 +<br/>設定一顆側鍵映射"]
    D --> I["Input Sources：一條 App 規則 +<br/>一條網站規則"]
    D --> K["Keyboard / AIx：<br/>一組快捷鍵或 Quick Test"]
    M --> V["使用 Test Gestures 驗證"]
    I --> V
    K --> V
```

## 步驟 1：從「應用程式」啟動

1. 從 `/Applications` 開啟 **LinguaX**。
2. 確認 macOS 選單列出現 LinguaX 圖示，點按圖示即可開啟主視窗。

<ThemedImage
  alt={"macOS 選單列示意圖，顯示 LinguaX 滑鼠圖示位於系統狀態圖示旁"}
  sources={{
    light: useBaseUrl('/img/linguax-menubar-icon.svg'),
    dark: useBaseUrl('/img/linguax-menubar-icon-dark.svg'),
  }}
  width="720"
/>

## 步驟 2：授予 macOS 權限

1. 在 LinguaX 左側欄開啟 **General → Permissions**。
2. 分別點按 **Accessibility**（輔助使用）與 **Input Monitoring**（輸入監控）旁的 **Open Settings**，並在對應的 macOS「系統設定」面板中啟用 **LinguaX**。
3. 回到 LinguaX——兩張權限卡片會自動更新為 **Granted**（若剛開啟權限仍顯示 **Required**，請結束並重新開啟 LinguaX）。

- **Accessibility（輔助使用）**：用於攔截滑鼠事件、平滑捲動、Pointer Speed、模擬快捷鍵、讀取瀏覽器網址以套用網站規則，以及讀取 AIx 選取文字。
- **Input Monitoring（輸入監控）**：用於偵測 HID 裝置與擷取滑鼠按鍵／快捷鍵。
- App 層級的輸入法切換不需要輔助使用權限；網站網域規則則需要該權限。

:::note macOS 27.3 及更新版本
在 macOS 27.3 上，LinguaX 的輔助使用權限改由 **System Settings → Privacy & Security → System & App Protection Override**（系統與 App 保護覆寫）授予（新的「輔助使用」清單僅保留給輔助技術使用）。請點按 **+**，選取 `/Applications/LinguaX.app`，並選擇 **Override System Protections**——**不要**選 **Choose Apps**。完整步驟請參閱[macOS 權限](/docs/troubleshooting/permissions-on-macos#macos-27-3)。
:::

<ThemedImage
  alt={"LinguaX General → Permissions 畫面顯示 Accessibility 與 Input Monitoring 皆為 Granted"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## 步驟 3：完成第一個 Mouse 設定

在左側欄開啟 **Mouse**。三欄式版面將裝置示意圖放在左欄、按鍵手勢放在中欄，**Pointer & Scroll** 放在右欄。

1. 在 **Pointer & Scroll → SMOOTH SCROLL** 中開啟 **Enabled**，並捲動長網頁或文件感受效果。（捲動時按住 `⌘`、`⌥`、`⌃`、`⇧` 或 `Fn` 可暫時停用平滑處理，確保縮放精準。）
2. 點按滑鼠圖示上的一顆按鍵標記（例如 `S2`），選擇 **Click**，並指派一個高頻動作（例如 **Mission Control** 或 **Back**）。
3. 點按左欄 **CONFIGURATION** 底下的 **Test Gestures**，確認按鍵觸發乾淨俐落。

<ThemedImage
  alt={"LinguaX Mouse 工作區顯示 MX Master 3S 按鍵槽位、Side 2 手勢清單與 Pointer & Scroll 控制項"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 步驟 4：體驗 Input Sources（選用）

如果你平時會使用多種語言輸入，請開啟左側欄的 **Input Sources**：

1. 在右側 **Source Settings** 欄中開啟 **Automatic Switching**，並設定 **Default Source**（例如 `ABC`）。
2. 開啟 **App Rules**，點按 **+ Add**，為常用的程式碼編輯器或通訊 App 指定偏好的輸入法。
3. 開啟 **Web Rules**，點按 **+ Add**，為一個常用網域建立規則（例如 `google.com` → `ABC`）。網域規則支援 Safari、Chrome、Edge、Brave、Opera 與 Arc（不支援 Firefox）。
4. 在這些 App 與瀏覽器分頁之間切換，確認輸入法會自動跟隨變更。

<ThemedImage
  alt={"LinguaX Input Sources 工作區顯示 App Rules 與已開啟 Automatic Switching 的 Source Settings"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

## 步驟 5：探索 Keyboard 與 AIx（選用）

- **Keyboard：**開啟左側欄 **Keyboard**，點按 **+ Add**，將全域快捷鍵綁定到系統設定、開啟 App、預設文字、Apple 捷徑或 AppleScript 範本（首次執行時請同意 macOS 的**自動化（Automation）**授權提示）。
- **AIx：**開啟 **AIx → Service** 選擇 **LinguaX AI** 或 **Your API**，檢視並同意文字傳輸條款後，即可在 **AIx → Overview → Quick Test** 輸入短句試用。
- **啟動行為：**開啟 **General → General** 啟用 **Launch at Login**，並決定是否保留 **Show Action Feedback** 與 **Show Menu Bar Icon**。

## 相關文件

- [快速導覽](/docs/getting-started/quick-tour)——五分鐘走遍全部五個側邊欄頁面
- [Mouse 概覽](/docs/mouse-plus/overview)——平滑捲動、手勢、硬體 DPI 與個別 App 覆寫
- [App 與網站規則](/docs/input-source/app-and-website-rules)——網域比對邏輯與優先順序說明
- [AIx 文字動作](/docs/aix/overview)——內建動作、自訂提示詞與隱私控制
- [常見問題排解](/docs/troubleshooting/common-issues)——功能未觸發時的快速檢查
