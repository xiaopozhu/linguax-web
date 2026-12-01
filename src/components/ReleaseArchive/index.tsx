import React, { useMemo, useState } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import { useDownload, type ReleaseInfo } from '@site/src/hooks/useDownload';
import { resolveDownloadSource, trackAppDownload } from '@site/src/utils/analytics';
import styles from './ReleaseArchive.module.css';

type ChannelFilter = 'all' | 'stable' | 'beta';

function formatDate(raw?: string): string {
  if (!raw) return '—';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toISOString().slice(0, 10);
}

function formatSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '—';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function normalizeChannel(release: ReleaseInfo): 'stable' | 'beta' | string {
  const ch = release.channel?.trim().toLowerCase();
  if (!ch || ch === 'stable') return 'stable';
  return ch;
}

export default function ReleaseArchive(): React.JSX.Element {
  const { loading, error, allReleases, releaseInfo, betaReleaseInfo } = useDownload();
  const [filter, setFilter] = useState<ChannelFilter>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return allReleases;
    return allReleases.filter((item) => normalizeChannel(item) === filter);
  }, [allReleases, filter]);

  const counts = useMemo(() => {
    let stable = 0;
    let beta = 0;
    for (const item of allReleases) {
      const ch = normalizeChannel(item);
      if (ch === 'beta') beta += 1;
      else if (ch === 'stable') stable += 1;
    }
    return { all: allReleases.length, stable, beta };
  }, [allReleases]);

  const handleArchiveClick = (item: ReleaseInfo) => {
    const ch = normalizeChannel(item) === 'beta' ? 'beta' : 'stable';
    trackAppDownload({
      channel: ch,
      trigger: 'manual_button',
      source: resolveDownloadSource(),
      version: item.version,
      fileUrl: item.downloadUrl,
    });
  };

  return (
    <div className={styles.archive}>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="tablist" aria-label={translate({
          id: 'releaseArchive.filterAria',
          message: 'Filter releases by channel',
        })}>
          {(['all', 'stable', 'beta'] as const).map((tab) => {
            const label =
              tab === 'all'
                ? translate({ id: 'releaseArchive.filter.all', message: 'All' })
                : tab === 'stable'
                  ? translate({ id: 'releaseArchive.filter.stable', message: 'Stable' })
                  : translate({ id: 'releaseArchive.filter.beta', message: 'Beta' });
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`${styles.filterBtn} ${filter === tab ? styles.filterBtnActive : ''}`}
                onClick={() => setFilter(tab)}
              >
                {label} <span className={styles.count}>{counts[tab]}</span>
              </button>
            );
          })}
        </div>
        <span className={styles.feedHint}>
          <Translate id="releaseArchive.feedSource">Live from Sparkle appcast</Translate>
        </span>
      </div>

      {loading && allReleases.length === 0 ? (
        <div className={styles.stateBox}>
          <Translate id="releaseArchive.loading">Loading published builds…</Translate>
        </div>
      ) : error && allReleases.length === 0 ? (
        <div className={styles.stateBox}>
          <p className={styles.errorText}>
            <Translate id="releaseArchive.error">
              Could not load the live release feed right now.
            </Translate>
          </p>
          <p className={styles.fallbackLinks}>
            <a href="https://st.deepzz.com/linguax/appcast.xml" target="_blank" rel="noopener noreferrer">
              <Translate id="releaseArchive.openAppcast">Open appcast.xml directly</Translate>
            </a>
            {' · '}
            <a href="mailto:hello@linguax.app">hello@linguax.app</a>
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className={styles.stateBox}>
          <Translate id="releaseArchive.empty">No builds listed for this channel yet.</Translate>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th><Translate id="releaseArchive.col.version">Version</Translate></th>
                <th><Translate id="releaseArchive.col.channel">Channel</Translate></th>
                <th><Translate id="releaseArchive.col.date">Release date</Translate></th>
                <th><Translate id="releaseArchive.col.macos">macOS</Translate></th>
                <th><Translate id="releaseArchive.col.size">Size</Translate></th>
                <th><Translate id="releaseArchive.col.download">Download</Translate></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const ch = normalizeChannel(item);
                const isLatestStable = ch === 'stable' && item.downloadUrl === releaseInfo?.downloadUrl;
                const isLatestBeta = ch === 'beta' && item.downloadUrl === betaReleaseInfo?.downloadUrl;
                return (
                  <tr key={`${item.version ?? ''}-${item.downloadUrl ?? ''}`}>
                    <td className={styles.versionCell}>
                      <code>{item.version || item.title || '—'}</code>
                    </td>
                    <td>
                      <span
                        className={`${styles.badge} ${
                          ch === 'beta' ? styles.badgeBeta : styles.badgeStable
                        }`}
                      >
                        {isLatestStable ? (
                          <Translate id="releaseArchive.badge.latestStable">Latest Stable</Translate>
                        ) : isLatestBeta ? (
                          <Translate id="releaseArchive.badge.latestBeta">Latest Beta</Translate>
                        ) : ch === 'beta' ? (
                          <Translate id="releaseArchive.badge.beta">Beta</Translate>
                        ) : (
                          <Translate id="releaseArchive.badge.stable">Stable</Translate>
                        )}
                      </span>
                    </td>
                    <td className={styles.metaCell}>{formatDate(item.releaseDate)}</td>
                    <td className={styles.metaCell}>
                      {item.minimumSystemVersion ? `macOS ${item.minimumSystemVersion}+` : 'macOS 13+'}
                    </td>
                    <td className={styles.metaCell}>{formatSize(item.fileSizeBytes)}</td>
                    <td>
                      {item.downloadUrl ? (
                        <a
                          className={styles.downloadLink}
                          href={item.downloadUrl}
                          download
                          onClick={() => handleArchiveClick(item)}
                        >
                          <Translate id="releaseArchive.downloadZip">Download .zip</Translate>
                        </a>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
