---
title: "記錄與診斷"
description: "開啟 LinguaX 診斷中心，擷取並匯出記錄，準備可重現問題的回報資料。"
keywords:
  - LinguaX 記錄
  - LinguaX 診斷
  - LinguaX 問題回報
---


完整的診斷資料能大幅縮短問題處理時間。

## 開啟診斷中心 {#how-to-enable-diagnostics-in-release-build}

### 擷取與匯出 {#session-unlock-from-settings}

1. 開啟 LinguaX，進入 **General → Support**（一般 → 支援）。
2. 點按 **Diagnostics** 區域中的 **Diagnostics Center**（診斷中心）。面板開啟後會自動開始擷取。
3. 保持診斷面板開啟，重現遇到的問題。
4. 點按 **Export Diagnostics**（匯出診斷），儲存診斷包，並連同重現步驟提供給支援人員。

```mermaid
flowchart TD
    S["General → Support"] --> D["開啟 Diagnostics Center"]
    D --> R["保持面板開啟並重現問題"]
    R --> E["Export Diagnostics 匯出診斷"]
    E --> A["將診斷包與重現步驟提供給支援人員"]
```

關閉診斷面板後會自動停止擷取。匯出內容包含 App 與裝置記錄，不包含輸入的文字或授權檔案內容。

## 需要收集的資料 {#what-to-collect}

- LinguaX 版本。
- macOS 版本。
- 發生問題的 App／瀏覽器名稱。
- 發生問題的網域（若與網站規則有關）。
- 問題發生時間。
- 預期行為與實際行為的具體差異。
- 精簡的重現步驟。

## 重現範本 {#reproduction-template}

1. 開啟「某個 App 或網站」。
2. 從「情境 A」切換到「情境 B」。
3. 實際結果：「發生的行為」。
4. 預期結果：「應該發生的行為」。

## 規則快照清單 {#rule-snapshot-checklist}

提交問題前，請記錄：

- 預期觸發的 App 規則。
- 預期觸發的網域規則（若有）。
- 任何範圍較廣或互相重疊的規則。

## 建議附上的證據 {#evidence-to-attach}

- 相關規則設定的螢幕截圖。
- 簡短的螢幕錄影。
- App 內顯示的完整錯誤文字。

請避免分享敏感個人資料。

## 聯絡支援前的基本驗證 {#minimal-validation-before-contacting-support}

1. 重新啟動 LinguaX。
2. 測試一項簡化後的規則。
3. 重新測試原本的情境。

若問題仍持續，請提供收集好的診斷資料。

## 回饋獎勵政策 {#feedback-reward-policy}

若你的回饋獲採納並隨版本發布，LinguaX 將贈送一年授權。

## 相關文件 {#related-docs}

- [滑鼠問題](/zh-Hant/docs/troubleshooting/mouse-issues)
- [常見問題排解](/zh-Hant/docs/troubleshooting/common-issues)
- [macOS 權限](/zh-Hant/docs/troubleshooting/permissions-on-macos)
- [與其他工具的衝突](/zh-Hant/docs/troubleshooting/conflicts-with-other-tools)
