import React, { useState } from 'react';
import type { PopXExtensionPackage } from '@site/src/types/popxExtension';
import {
  downloadExtensionPackage,
  serializePackage,
  validatePackage,
} from '@site/src/utils/popxPackage';
import SymbolIcon from './SymbolIcon';
import styles from './popx.module.css';

export default function ExtensionPreview({
  pkg,
  isZh,
}: {
  pkg: PopXExtensionPackage;
  isZh: boolean;
}): React.JSX.Element {
  const [barMode, setBarMode] = useState<'text' | 'icon'>('text');
  const [showJson, setShowJson] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);

  const issues = validatePackage(pkg, isZh);
  const isValid = issues.length === 0;
  const jsonText = serializePackage(pkg);
  const optionDefs = pkg.payload.optionDefinitions ?? [];

  const handleExport = () => {
    if (!isValid) return;
    downloadExtensionPackage(pkg);
    setExported(true);
    window.setTimeout(() => setExported(false), 2600);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure in unsupported contexts
    }
  };

  const displayName = pkg.title.trim() || (isZh ? '未命名扩展' : 'Untitled Extension');

  return (
    <>
      <div className={styles.sectionCard}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <h3 className={styles.sectionHeading} style={{ margin: 0 }}>
            {isZh ? '划词浮条预览' : 'Selection Bar Preview'}
          </h3>
          <div className={styles.previewModeToggle}>
            <button
              type="button"
              className={`${styles.previewModeBtn} ${barMode === 'icon' ? styles.previewModeBtnActive : ''}`}
              onClick={() => setBarMode('icon')}
            >
              {isZh ? '图标' : 'Icon'}
            </button>
            <button
              type="button"
              className={`${styles.previewModeBtn} ${barMode === 'text' ? styles.previewModeBtnActive : ''}`}
              onClick={() => setBarMode('text')}
            >
              {isZh ? '文字' : 'Text'}
            </button>
          </div>
        </div>

        <div className={styles.barStage}>
          <div className={styles.floatingBar}>
            <span className={styles.barItem}>
              {barMode === 'icon' ? <SymbolIcon name="bookmark" size={14} /> : isZh ? '复制' : 'Copy'}
            </span>
            <span className={styles.barItemHighlight}>
              <SymbolIcon name={pkg.symbol} size={14} />
              {barMode === 'text' && <span>{displayName}</span>}
            </span>
            <span className={styles.barItem}>
              {barMode === 'icon' ? <SymbolIcon name="magnifyingglass" size={14} /> : isZh ? '搜索' : 'Search'}
            </span>
            <span className={styles.barItem}>•••</span>
          </div>
          <span className={styles.hint} style={{ textAlign: 'center' }}>
            {isZh
              ? '导出 .linguaxext 后双击文件，即可安装到 LinguaX。'
              : 'Export .linguaxext and double-click the file to install into LinguaX.'}
          </span>
        </div>
      </div>

      {optionDefs.length > 0 && (
        <div className={styles.sectionCard}>
          <h3 className={styles.sectionHeading}>
            {isZh ? 'App 内配置项预览' : 'In-App Options Preview'}
          </h3>
          <div className={styles.optionPreviewList}>
            {optionDefs.map((opt) => (
              <div key={opt.id} className={styles.optionPreviewField}>
                <div className={styles.optionPreviewLabel}>
                  <span>{opt.label || opt.id}</span>
                  <span className={styles.kindBadge}>{opt.type}</span>
                </div>
                <div className={styles.optionPreviewMock}>
                  {opt.type === 'secret'
                    ? isZh
                      ? '••••••••（存储于 macOS 钥匙串）'
                      : '•••••••• (Stored in Keychain)'
                    : opt.type === 'boolean'
                      ? isZh
                        ? '开关控件'
                        : 'Toggle switch'
                      : opt.type === 'enum'
                        ? (opt.choices ?? []).join(' / ') || '—'
                        : opt.placeholder || opt.defaultValue || (isZh ? '用户输入文本' : 'User text input')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.sectionCard}>
        <h3 className={styles.sectionHeading}>{isZh ? '导出安装包' : 'Export Package'}</h3>

        {!isValid && (
          <ul className={styles.issuesList} style={{ marginBottom: 12 }}>
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        )}

        <div className={styles.exportActions}>
          <button
            type="button"
            className={styles.btnPrimary}
            disabled={!isValid}
            onClick={handleExport}
          >
            {exported
              ? isZh
                ? '已导出 · 双击文件安装'
                : 'Exported · Double-click to install'
              : isZh
                ? '导出 .linguaxext'
                : 'Export .linguaxext'}
          </button>

          <div className={styles.exportSecondaryRow}>
            <button
              type="button"
              className={`${styles.btnSecondary} ${styles.btnSmall}`}
              onClick={handleCopy}
            >
              {copied ? (isZh ? '已复制 JSON' : 'Copied JSON') : isZh ? '复制 JSON' : 'Copy JSON'}
            </button>
            <button
              type="button"
              className={`${styles.btnSecondary} ${styles.btnSmall}`}
              onClick={() => setShowJson((v) => !v)}
            >
              {showJson ? (isZh ? '收起源码' : 'Hide JSON') : isZh ? '查看 JSON' : 'View JSON'}
            </button>
          </div>
        </div>

        {showJson && <pre className={styles.jsonPre}>{jsonText}</pre>}
      </div>
    </>
  );
}
