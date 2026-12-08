import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import { LOGITECH_VENDOR_ID, hasHidppCollection } from '@site/src/components/PairingWidget/protocol/receiver-adapter';
import { Hidpp20Client, type LogitechDeviceSnapshot } from './protocol/hidpp20';
import styles from './LogitechStatusWidget.module.css';

export default function StatusPanel() {
  const downloadUrl = useBaseUrl('/download');
  const [client, setClient] = useState<Hidpp20Client | null>(null);
  const [devices, setDevices] = useState<LogitechDeviceSnapshot[] | null>(null);
  const [dpiDraft, setDpiDraft] = useState<Record<number, number>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientRef = useRef<Hidpp20Client | null>(null);
  clientRef.current = client;

  useEffect(
    () => () => {
      clientRef.current?.close().catch(() => {});
    },
    [],
  );

  useEffect(() => {
    if (!client || typeof navigator === 'undefined' || !navigator.hid?.addEventListener) return;
    const onDisconnect = (ev: HIDConnectionEvent) => {
      if (ev.device !== client.device) return;
      setClient(null);
      setDevices(null);
      setError(null);
    };
    navigator.hid.addEventListener('disconnect', onDisconnect);
    return () => navigator.hid.removeEventListener('disconnect', onDisconnect);
  }, [client]);

  const scanClient = useCallback(async (target: Hidpp20Client) => {
    setBusy(true);
    setError(null);
    try {
      const found = await target.probeAllDevices();
      setDevices(found);
      const nextDraft: Record<number, number> = {};
      for (const d of found) {
        if (d.dpi) nextDraft[d.deviceIdx] = d.dpi.current;
      }
      setDpiDraft(nextDraft);
    } catch (e) {
      setError(
        translate(
          {
            id: 'statusTool.widget.scanError',
            message: 'Could not read device status: {reason}',
            description: 'Error when reading HID++ 2.0 device status fails',
          },
          { reason: e instanceof Error ? e.message : String(e) },
        ),
      );
    } finally {
      setBusy(false);
    }
  }, []);

  const onConnect = useCallback(async () => {
    setError(null);
    try {
      const picked = await navigator.hid.requestDevice({
        filters: [
          { vendorId: LOGITECH_VENDOR_ID, usagePage: 0xff00 },
          { vendorId: LOGITECH_VENDOR_ID, usagePage: 0xff43 },
        ],
      });
      if (picked.length === 0) return;
      const dev = picked.find((d) => hasHidppCollection(d)) ?? picked[0];
      if (client && client.device === dev) {
        await scanClient(client);
        return;
      }
      const next = new Hidpp20Client(dev);
      await next.open();
      if (client) await client.close().catch(() => {});
      setClient(next);
      await scanClient(next);
    } catch {
      setError(
        translate({
          id: 'statusTool.widget.connectError',
          message: 'Could not open the Logitech USB device. Close Logi Options+ or G HUB and try again.',
          description: 'Error when opening WebHID device for status reading fails',
        }),
      );
    }
  }, [client, scanClient]);

  const onApplyDpi = useCallback(
    async (snap: LogitechDeviceSnapshot) => {
      if (!client || !snap.dpi) return;
      const desired = dpiDraft[snap.deviceIdx] ?? snap.dpi.current;
      setBusy(true);
      setError(null);
      try {
        const applied = await client.setDpi(snap.deviceIdx, snap.dpi.featureIdx, desired);
        setDevices((prev) =>
          prev
            ? prev.map((d) =>
                d.deviceIdx === snap.deviceIdx && d.dpi
                  ? { ...d, dpi: { ...d.dpi, current: applied } }
                  : d,
              )
            : prev,
        );
        setDpiDraft((prev) => ({ ...prev, [snap.deviceIdx]: applied }));
      } catch (e) {
        setError(
          translate(
            {
              id: 'statusTool.widget.writeError',
              message: 'Could not update setting: {reason}',
              description: 'Error when writing DPI or wheel mode fails',
            },
            { reason: e instanceof Error ? e.message : String(e) },
          ),
        );
      } finally {
        setBusy(false);
      }
    },
    [client, dpiDraft],
  );

  const onSetWheel = useCallback(
    async (snap: LogitechDeviceSnapshot, mode: 1 | 2) => {
      if (!client || !snap.wheel) return;
      setBusy(true);
      setError(null);
      try {
        const nextStatus = await client.setWheelMode(snap.deviceIdx, snap.wheel, mode);
        setDevices((prev) =>
          prev
            ? prev.map((d) =>
                d.deviceIdx === snap.deviceIdx && d.wheel
                  ? { ...d, wheel: { ...d.wheel, status: nextStatus } }
                  : d,
              )
            : prev,
        );
      } catch (e) {
        setError(
          translate(
            {
              id: 'statusTool.widget.writeError',
              message: 'Could not update setting: {reason}',
              description: 'Error when writing DPI or wheel mode fails',
            },
            { reason: e instanceof Error ? e.message : String(e) },
          ),
        );
      } finally {
        setBusy(false);
      }
    },
    [client],
  );

  return (
    <div>
      <div className={styles.actions}>
        <button type="button" className={styles.primaryBtn} disabled={busy} onClick={onConnect}>
          {client ? (
            <Translate id="statusTool.widget.switchBtn" description="Switch Logitech USB device button">
              Switch USB receiver / mouse
            </Translate>
          ) : (
            <Translate id="statusTool.widget.connectBtn" description="Connect Logitech USB device button">
              Connect Logitech receiver or USB mouse
            </Translate>
          )}
        </button>
        {client && (
          <button
            type="button"
            className={styles.secondaryBtn}
            disabled={busy}
            onClick={() => void scanClient(client)}
          >
            <Translate id="statusTool.widget.refreshBtn" description="Refresh device readings button">
              Refresh
            </Translate>
          </button>
        )}
      </div>

      {!client && !error && (
        <p className={styles.hint}>
          <Translate id="statusTool.widget.idleHint" description="Hint before connecting a Logitech device">
            Works with Logi Bolt, Unifying, Lightspeed receivers, and wired USB Logitech mice. Move or click your wireless mouse first so it wakes from sleep.
          </Translate>
        </p>
      )}

      {busy && devices === null && (
        <p className={styles.hint} role="status">
          <Translate id="statusTool.widget.scanning" description="Scanning status text">
            Reading battery, DPI, and SmartShift status…
          </Translate>
        </p>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {devices && devices.length === 0 && !busy && (
        <p className={styles.hint}>
          <Translate id="statusTool.widget.noOnline" description="Shown when receiver has no awake HID++ 2.0 devices">
            No awake HID++ 2.0 device responded. Move or click your mouse to wake it, then click Refresh.
          </Translate>
        </p>
      )}

      {devices && devices.length > 0 && (
        <div className={styles.deviceList}>
          {devices.map((snap) => {
            const draft = dpiDraft[snap.deviceIdx] ?? snap.dpi?.current ?? 1000;
            const batteryPct = snap.battery?.percentage ?? null;
            return (
              <div key={snap.deviceIdx} className={styles.deviceCard}>
                <div className={styles.deviceHead}>
                  <h3 className={styles.deviceName}>{snap.name}</h3>
                  <span className={styles.slotTag}>
                    {snap.deviceIdx === 0xff
                      ? translate({ id: 'statusTool.widget.directUsb', message: 'Wired USB' })
                      : translate(
                          { id: 'statusTool.widget.slotTag', message: 'Receiver slot {n}' },
                          { n: snap.deviceIdx },
                        )}
                  </span>
                </div>

                <div className={styles.statsGrid}>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>
                      <Translate id="statusTool.widget.batteryLabel" description="Battery card label">
                        Battery
                      </Translate>
                    </div>
                    <div className={styles.statBig}>
                      {batteryPct !== null ? `${batteryPct}%` : '—'}
                    </div>
                    {batteryPct !== null && (
                      <div className={styles.batteryBar}>
                        <div
                          className={`${styles.batteryFill} ${batteryPct <= 15 ? styles.batteryLow : ''}`}
                          style={{ width: `${Math.max(4, Math.min(100, batteryPct))}%` }}
                        />
                      </div>
                    )}
                    <div className={styles.hint}>
                      {snap.battery?.isCharging ? (
                        <Translate id="statusTool.widget.charging" description="Battery charging status">
                          Charging
                        </Translate>
                      ) : batteryPct !== null ? (
                        <Translate id="statusTool.widget.discharging" description="Battery on wireless power">
                          Wireless
                        </Translate>
                      ) : (
                        <Translate id="statusTool.widget.notSupported" description="Feature not supported">
                          Not reported
                        </Translate>
                      )}
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>
                      <Translate id="statusTool.widget.dpiLabel" description="Hardware DPI card label">
                        Hardware DPI
                      </Translate>
                    </div>
                    {snap.dpi ? (
                      <>
                        <div className={styles.statBig}>{draft} DPI</div>
                        <div className={styles.dpiRow}>
                          <input
                            type="range"
                            className={styles.dpiSlider}
                            min={snap.dpi.capability.min}
                            max={snap.dpi.capability.max}
                            step={snap.dpi.capability.step}
                            value={draft}
                            onChange={(e) =>
                              setDpiDraft((prev) => ({ ...prev, [snap.deviceIdx]: Number(e.target.value) }))
                            }
                          />
                          <button
                            type="button"
                            className={styles.secondaryBtn}
                            disabled={busy || draft === snap.dpi.current}
                            onClick={() => void onApplyDpi(snap)}
                          >
                            <Translate id="statusTool.widget.applyDpi" description="Apply DPI button">
                              Apply
                            </Translate>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className={styles.hint}>
                        <Translate id="statusTool.widget.notSupported" description="Feature not supported">
                          Not reported
                        </Translate>
                      </div>
                    )}
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>
                      <Translate id="statusTool.widget.wheelLabel" description="SmartShift wheel mode card label">
                        Scroll Wheel Mode
                      </Translate>
                    </div>
                    {snap.wheel ? (
                      <>
                        <div className={styles.statBig}>
                          {snap.wheel.status.mode === 1 ? (
                            <Translate id="statusTool.widget.modeFreeSpin" description="Free-spin wheel mode">
                              Free-Spin
                            </Translate>
                          ) : (
                            <Translate id="statusTool.widget.modeRatchet" description="Ratchet wheel mode">
                              Ratchet
                            </Translate>
                          )}
                        </div>
                        <div className={styles.modeBtns}>
                          <button
                            type="button"
                            className={`${styles.modeBtn} ${snap.wheel.status.mode === 2 ? styles.modeBtnActive : ''}`}
                            disabled={busy}
                            onClick={() => void onSetWheel(snap, 2)}
                          >
                            <Translate id="statusTool.widget.modeRatchet" description="Ratchet wheel mode">
                              Ratchet
                            </Translate>
                          </button>
                          <button
                            type="button"
                            className={`${styles.modeBtn} ${snap.wheel.status.mode === 1 ? styles.modeBtnActive : ''}`}
                            disabled={busy}
                            onClick={() => void onSetWheel(snap, 1)}
                          >
                            <Translate id="statusTool.widget.modeFreeSpin" description="Free-spin wheel mode">
                              Free-Spin
                            </Translate>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className={styles.hint}>
                        <Translate id="statusTool.widget.notSupported" description="Feature not supported">
                          Not reported
                        </Translate>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <p className={styles.persistNote}>
            <Translate
              id="statusTool.widget.persistNote"
              description="Note explaining why desktop app keeps DPI synced after sleep"
              values={{
                app: (
                  <Link
                    to={downloadUrl}
                    onClick={() =>
                      trackDownloadCtaClick({
                        source: 'status_tool_persist_note',
                        placement: 'logitech_status_widget',
                      })
                    }
                  >
                    LinguaX
                  </Link>
                ),
              }}
            >
              {'Browser DPI changes reset on some mice after sleep or reconnect. Install {app} (~10 MB native macOS) to keep hardware DPI, battery readout, SmartShift toggling, and side-button mapping synced automatically.'}
            </Translate>
          </p>
        </div>
      )}
    </div>
  );
}
