import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import type { PopXCatalogItem, PopXExtensionKind } from '@site/src/types/popxExtension';
import { downloadExtensionPackage } from '@site/src/utils/popxPackage';
import SymbolIcon from './SymbolIcon';
import styles from './popx.module.css';

function kindBadgeLabel(kind: PopXExtensionKind, isZh: boolean): string {
  switch (kind) {
    case 'urlTemplate':
      return 'URL';
    case 'javascript':
      return 'JS';
    case 'aix':
      return 'AIx';
    case 'shellScript':
      return 'Shell';
    case 'siriShortcut':
      return isZh ? '快捷指令' : 'Shortcut';
  }
}

export default function ExtensionCard({
  item,
  isZh,
}: {
  item: PopXCatalogItem;
  isZh: boolean;
}): React.JSX.Element {
  const [downloaded, setDownloaded] = useState(false);

  const displayTitle = isZh ? item.titleZh : item.pkg.title;
  const displayDetail = isZh ? item.detailZh : item.pkg.detail;
  const hasRequiredOptions = (item.pkg.payload.optionDefinitions ?? []).some((o) => o.isRequired);
  const isMacOnly =
    item.pkg.platforms?.length === 1 && item.pkg.platforms[0] === 'macos';

  const handleDownload = () => {
    const localizedPkg = isZh
      ? { ...item.pkg, title: item.titleZh, detail: item.detailZh }
      : item.pkg;
    downloadExtensionPackage(localizedPkg, item.slug);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <article className={styles.card}>
      <div>
        <div className={styles.cardHead}>
          <span className={styles.cardIcon}>
            <SymbolIcon name={item.pkg.symbol} size={18} />
          </span>
          <div className={styles.cardMeta}>
            <div className={styles.cardTitleRow}>
              <h3 className={styles.cardTitle}>{displayTitle}</h3>
            </div>
            <div className={styles.badges}>
              <span className={styles.kindBadge}>{kindBadgeLabel(item.pkg.kind, isZh)}</span>
              {hasRequiredOptions && (
                <span className={styles.configBadge}>
                  {isZh ? '需配置' : 'Setup required'}
                </span>
              )}
              {isMacOnly && <span className={styles.platformBadge}>macOS</span>}
            </div>
          </div>
        </div>
        <p className={styles.cardDesc}>{displayDetail}</p>
      </div>

      <div className={styles.cardFooter}>
        <button
          type="button"
          className={`${styles.btnPrimary} ${styles.btnSmall}`}
          onClick={handleDownload}
        >
          {downloaded
            ? isZh
              ? '已下载 · 双击安装'
              : 'Downloaded · Double-click'
            : isZh
              ? '下载 .linguaxext'
              : 'Download .linguaxext'}
        </button>
        <Link
          to={`/extensions/create?from=${encodeURIComponent(item.slug)}`}
          className={`${styles.btnSecondary} ${styles.btnSmall}`}
        >
          {isZh ? '自定义' : 'Customize'}
        </Link>
      </div>
    </article>
  );
}
