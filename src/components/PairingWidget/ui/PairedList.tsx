import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import type { PairedDevice, ReceiverAdapter } from '../protocol/receiver-adapter';
import styles from '../PairingWidget.module.css';

interface PairedListProps {
  adapter: ReceiverAdapter;
  refreshKey?: number;
  onCountChange?: (count: number) => void;
}

/** 已配对设备列表 + 逐行 Unpair（B8；UnpairAction 合并于此，见 plan 偏差记录） */
export default function PairedList({ adapter, refreshKey = 0, onCountChange }: PairedListProps) {
  const downloadUrl = useBaseUrl('/download');
  const [devices, setDevices] = useState<PairedDevice[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const reqIdRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    const id = ++reqIdRef.current;
    setBusy(true);
    setError(null);
    try {
      await adapter.open();
      const next = await adapter.listPaired();
      if (!mountedRef.current || reqIdRef.current !== id) return;
      setDevices(next);
      onCountChange?.(next.length);
    } catch (e) {
      if (!mountedRef.current || reqIdRef.current !== id) return;
      console.error('[PairingWidget] listPaired failed', { kind: adapter.kind, error: e });
      setError(
        translate(
          {
            id: 'pairWidget.list.readError',
            message: 'Could not read paired devices: {reason}',
            description: 'Error message when listPaired fails',
          },
          { reason: e instanceof Error ? e.message : String(e) },
        ),
      );
    } finally {
      if (mountedRef.current && reqIdRef.current === id) setBusy(false);
    }
  }, [adapter, onCountChange]);

  useEffect(() => {
    void refresh();
  }, [refresh, refreshKey]);

  const onUnpair = useCallback(
    async (d: PairedDevice) => {
      const label = d.name || translate({ id: 'pairWidget.list.slotLabel', message: 'slot {n}' }, { n: d.index });
      const confirmMsg = translate(
        {
          id: 'pairWidget.list.unpairConfirm',
          message: 'Unpair {label}? It will stop working until you pair it again.',
          description: 'Confirm dialog before unpairing a device',
        },
        { label },
      );
      // eslint-disable-next-line no-alert
      if (!window.confirm(confirmMsg)) return;
      setBusy(true);
      try {
        await adapter.unpair(d.index);
        if (!mountedRef.current) return;
        await refresh();
      } catch (e) {
        if (!mountedRef.current) return;
        console.error('[PairingWidget] unpair failed', { kind: adapter.kind, slot: d.index, error: e });
        setError(
          translate(
            {
              id: 'pairWidget.list.unpairError',
              message: 'Unpair failed: {reason}',
              description: 'Error message when unpair fails',
            },
            { reason: e instanceof Error ? e.message : String(e) },
          ),
        );
        setBusy(false);
      }
    },
    [adapter, refresh],
  );

  if (error) {
    return (
      <p className={styles.error} role="alert">
        {error}{' '}
        <button type="button" className={styles.linkBtn} disabled={busy} onClick={() => void refresh()}>
          <Translate id="pairWidget.btn.tryAgain" description="Button to reset and try again">
            Try again
          </Translate>
        </button>
      </p>
    );
  }
  if (devices === null) {
    return (
      <p className={styles.hint}>
        <Translate id="pairWidget.list.loading" description="Loading state while reading paired devices">
          Reading paired devices…
        </Translate>
      </p>
    );
  }
  if (devices.length === 0) {
    return (
      <p className={styles.hint}>
        <Translate id="pairWidget.list.empty" description="Empty paired-devices state">
          No devices paired to this receiver. You can pair a compatible device.
        </Translate>
      </p>
    );
  }

  return (
    <div>
      <table className={styles.pairedTable}>
        <thead>
          <tr>
            <th>
              <Translate id="pairWidget.list.header.slot" description="Table header for slot column">
                Slot
              </Translate>
            </th>
            <th>
              <Translate id="pairWidget.list.header.device" description="Table header for device column">
                Device
              </Translate>
            </th>
            <th aria-label="actions" />
          </tr>
        </thead>
        <tbody>
          {devices.map((d) => (
            <tr key={d.index}>
              <td>{d.index}</td>
              <td>
                {d.name || (
                  <em>
                    <Translate id="pairWidget.list.unknownDevice" description="Fallback name for unknown device">
                      unknown device
                    </Translate>
                  </em>
                )}
                {d.deviceKind && (
                  <span className={styles.kindBadge}>
                    {d.deviceKind === 'keyboard'
                      ? translate({ id: 'pairWidget.picker.kind.keyboard', message: 'keyboard' })
                      : translate({ id: 'pairWidget.picker.kind.mouse', message: 'mouse' })}
                  </span>
                )}
                {d.wpid && <span className={styles.hint}> ({d.wpid})</span>}
              </td>
              <td>
                <button type="button" className={styles.linkBtn} disabled={busy} onClick={() => onUnpair(d)}>
                  <Translate id="pairWidget.btn.unpair" description="Unpair a paired device">
                    Unpair
                  </Translate>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.listCta}>
        <span className={styles.hint}>
          <Translate
            id="pairWidget.list.ctaText"
            description="Post-list CTA nudge under paired devices table"
          >
            Want to remap side buttons and smooth scrolling on macOS without Logi Options+?
          </Translate>
        </span>
        <Link
          to={downloadUrl}
          className={styles.primaryBtn}
          onClick={() =>
            trackDownloadCtaClick({
              source: 'pair_list',
              placement: 'pair_widget_list',
            })
          }
        >
          <Translate id="pairWidget.list.ctaButton" description="Post-list download CTA button">
            Download LinguaX Free
          </Translate>
        </Link>
      </div>
    </div>
  );
}
