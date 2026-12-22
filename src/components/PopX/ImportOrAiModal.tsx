import React, { useState } from 'react';
import type { PopXExtensionPackage } from '@site/src/types/popxExtension';
import { buildAiGeneratorPrompt, parsePackageJson } from '@site/src/utils/popxPackage';
import styles from './popx.module.css';

export default function ImportOrAiModal({
  initialTab,
  isZh,
  onClose,
  onImported,
}: {
  initialTab: 'import' | 'ai';
  isZh: boolean;
  onClose: () => void;
  onImported: (pkg: PopXExtensionPackage) => void;
}): React.JSX.Element {
  const [tab, setTab] = useState<'import' | 'ai'>(initialTab);
  const [rawJson, setRawJson] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [promptCopied, setPromptCopied] = useState(false);

  const aiPrompt = buildAiGeneratorPrompt(isZh);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setRawJson(text);
      setError(null);
      const result = parsePackageJson(text, isZh);
      if (result.ok) {
        onImported(result.pkg);
        onClose();
      } else if ('error' in result) {
        setError(result.error);
      }
    } catch {
      setError(isZh ? '文件读取失败。' : 'Could not read file.');
    }
  };

  const handleApplyJson = () => {
    const stripped = rawJson
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '');
    const result = parsePackageJson(stripped, isZh);
    if (result.ok) {
      onImported(result.pkg);
      onClose();
    } else if ('error' in result) {
      setError(result.error);
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(aiPrompt);
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modalCard}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>
            {isZh ? '导入或用 AI 生成扩展' : 'Import or Generate with AI'}
          </h3>
          <button type="button" className={styles.btnGhost} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className={styles.modalTabs}>
          <button
            type="button"
            className={`${styles.pill} ${tab === 'import' ? styles.pillActive : ''}`}
            onClick={() => setTab('import')}
          >
            {isZh ? '导入文件 / 粘贴 JSON' : 'Import File / Paste JSON'}
          </button>
          <button
            type="button"
            className={`${styles.pill} ${tab === 'ai' ? styles.pillActive : ''}`}
            onClick={() => setTab('ai')}
          >
            {isZh ? '复制给 AI 生成' : 'Generate with AI'}
          </button>
        </div>

        {tab === 'import' ? (
          <div>
            <div className={styles.field}>
              <label className={styles.label}>
                {isZh ? '选择本地 .linguaxext 或 .json 文件' : 'Choose a local .linguaxext or .json file'}
              </label>
              <input
                type="file"
                accept=".linguaxext,.json,application/json"
                onChange={handleFileChange}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                {isZh ? '或直接粘贴 JSON（支持带 ```json 代码块）' : 'Or paste JSON directly'}
              </label>
              <textarea
                className={styles.codeArea}
                value={rawJson}
                onChange={(e) => {
                  setRawJson(e.target.value);
                  setError(null);
                }}
                placeholder='{"schemaVersion": 2, "kind": "urlTemplate", ...}'
              />
              {error && <span className={styles.testerError}>{error}</span>}
            </div>

            <div className={styles.modalFooter}>
              <button type="button" className={styles.btnSecondary} onClick={onClose}>
                {isZh ? '取消' : 'Cancel'}
              </button>
              <button
                type="button"
                className={styles.btnPrimary}
                disabled={!rawJson.trim()}
                onClick={handleApplyJson}
              >
                {isZh ? '加载到编辑器' : 'Load into Builder'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className={styles.hint} style={{ marginTop: 0 }}>
              {isZh
                ? '复制下面已写好 Schema v2 规范的提示词，发给 ChatGPT / Claude 描述你想要的扩展；把返回的 JSON 切回「粘贴 JSON」标签页即可校验并导出 .linguaxext。'
                : 'Copy this Schema v2 prompt to ChatGPT or Claude, describe what you want, then paste the returned JSON into the Import tab to validate and export .linguaxext.'}
            </p>
            <pre className={styles.jsonPre}>{aiPrompt}</pre>
            <div className={styles.modalFooter}>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={() => setTab('import')}
              >
                {isZh ? '去粘贴 JSON' : 'Paste JSON'}
              </button>
              <button type="button" className={styles.btnPrimary} onClick={handleCopyPrompt}>
                {promptCopied ? (isZh ? '已复制提示词' : 'Prompt Copied') : isZh ? '复制 AI 提示词' : 'Copy AI Prompt'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
