import React, { Suspense, lazy, useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate from '@docusaurus/Translate';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import styles from './LogitechStatusWidget.module.css';

const StatusPanel = lazy(() => import('./StatusPanel'));

export default function LogitechStatusWidget() {
  const downloadUrl = useBaseUrl('/download');
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.hid && typeof navigator.hid.requestDevice === 'function') {
      setCapable(true);
    }
  }, []);

  return (
    <aside className={styles.card} aria-label="Logitech WebHID battery and DPI tool">
      {capable ? (
        <Suspense fallback={null}>
          <StatusPanel />
        </Suspense>
      ) : (
        <div>
          <p className={styles.hint}>
            <Translate id="statusTool.fallback.desc" description="Fallback notice for Safari/Firefox users">
              Checking battery and hardware DPI in-browser requires WebHID (desktop Chrome or Edge). On macOS, LinguaX reads battery, adjusts DPI, and toggles SmartShift natively without Logi Options+.
            </Translate>
          </p>
          <div className={styles.actions} style={{ marginTop: '12px' }}>
            <Link
              to={downloadUrl}
              className={styles.primaryBtn}
              onClick={() =>
                trackDownloadCtaClick({
                  source: 'status_tool_safari_fallback',
                  placement: 'logitech_status_fallback',
                })
              }
            >
              <Translate id="statusTool.fallback.download" description="Fallback download button">
                Download LinguaX for macOS
              </Translate>
            </Link>
          </div>
        </div>
      )}
      <p className={styles.disclaimer}>
        <Translate id="pairWidget.disclaimer" description="Logitech trademarks disclaimer">
          Not affiliated with or endorsed by Logitech. “Logitech”, “MX Master”, “Bolt”, “Unifying”, “Lightspeed” are
          trademarks of Logitech International SA, used descriptively for compatibility.
        </Translate>
      </p>
    </aside>
  );
}
