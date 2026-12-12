import React from 'react';
import Translate from '@docusaurus/Translate';
import styles from './FlowCrossScreenDemo.module.css';

export default function FlowCrossScreenDemo(): React.JSX.Element {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.stageHeader}>
        <span className={styles.liveDot} />
        <span className={styles.stageBadge}>
          <Translate id="beta.demo.flow.linkStatus" description="Animated Flow demo link status">
            TLS 1.3 · UDP Fast-Path · 7.2ms
          </Translate>
        </span>
        <span className={styles.stageHint}>
          <Translate id="beta.demo.flow.escapeHint" description="Animated Flow demo escape shortcut">
            ⌃⌥⇧Esc Emergency Return
          </Translate>
        </span>
      </div>

      <div className={styles.screens}>
        <div className={`${styles.monitor} ${styles.macMonitor}`}>
          <div className={styles.monitorBar}>
            <span className={styles.trafficDots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.osLabel}>macOS · MacBook Pro</span>
            <span className={`${styles.focusTag} ${styles.focusMac}`}>
              <Translate id="beta.demo.flow.active" description="Active focus pill">Active</Translate>
            </span>
          </div>
          <div className={styles.monitorBody}>
            <div className={styles.mockDoc}>
              <div className={styles.mockLineWide} />
              <div className={styles.mockLineMid} />
              <div className={styles.mockCopyChip}>
                <span>⌘C</span>
                <Translate id="beta.demo.flow.copied" description="Copied file chip on Mac">
                  design-spec.pdf
                </Translate>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.edgeSeam}>
          <span className={styles.seamLine} />
          <span className={styles.seamPill}>↔</span>
        </div>

        <div className={`${styles.monitor} ${styles.winMonitor}`}>
          <div className={styles.monitorBar}>
            <span className={styles.osLabel}>Windows 11 · Desktop PC</span>
            <span className={`${styles.focusTag} ${styles.focusWin}`}>
              <Translate id="beta.demo.flow.remote" description="Remote controlled pill">Controlled</Translate>
            </span>
            <span className={styles.winControls}>
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className={styles.monitorBody}>
            <div className={styles.mockDoc}>
              <div className={styles.mockLineWide} />
              <div className={styles.mockLineShort} />
              <div className={styles.mockPasteChip}>
                <span>Ctrl+V</span>
                <Translate id="beta.demo.flow.pasted" description="Pasted file chip on Windows">
                  Streamed via LAN
                </Translate>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.animatedCursor}>
          <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
            <path
              d="M2.5 2L17.5 13.2L10.4 14.3L13.5 21.1L10.7 22.4L7.6 15.6L2.5 19.6V2Z"
              fill="#FF7F50"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className={styles.topologyStrip}>
        <span className={styles.slotMuted}>
          <Translate id="beta.demo.flow.slotTop" description="Flow top screen slot">↑ Top</Translate>
        </span>
        <span className={styles.slotLocal}>
          <Translate id="beta.demo.flow.slotLocal" description="Flow local Mac screen slot">macOS (This Mac)</Translate>
        </span>
        <span className={styles.slotPeer}>Windows PC · 7.2ms</span>
        <span className={styles.slotMuted}>
          <Translate id="beta.demo.flow.slotBottom" description="Flow bottom screen slot">↓ Bottom</Translate>
        </span>
      </div>
    </div>
  );
}
