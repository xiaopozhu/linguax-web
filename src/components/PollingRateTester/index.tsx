import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate from '@docusaurus/Translate';
import styles from './PollingRateTester.module.css';

interface Snapshot {
  avgHz: number;
  peakHz: number;
  intervalMs: number;
  samples: number;
}

export default function PollingRateTester() {
  const pairUrl = useBaseUrl('/tools/pair-logitech-receiver');
  const downloadUrl = useBaseUrl('/download');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timestampsRef = useRef<number[]>([]);
  const historyRef = useRef<number[]>([]);
  const peakRef = useRef(0);
  const lastDrawRef = useRef(0);

  const [currentHz, setCurrentHz] = useState(0);
  const [avgHz, setAvgHz] = useState(0);
  const [peakHz, setPeakHz] = useState(0);
  const [intervalMs, setIntervalMs] = useState(0);
  const [samples, setSamples] = useState(0);
  const [active, setActive] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [snapA, setSnapA] = useState<Snapshot | null>(null);
  const [snapB, setSnapB] = useState<Snapshot | null>(null);

  const drawWave = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const pts = historyRef.current;
    if (pts.length < 2) return;
    const maxHz = Math.max(250, ...pts, 1000);
    const padY = 18 * dpr;
    const usableH = h - padY * 2;

    // Reference lines at 125 Hz and 1000 Hz
    ctx.strokeStyle = 'rgba(128, 128, 128, 0.2)';
    ctx.lineWidth = 1 * dpr;
    for (const refHz of [125, 500, 1000]) {
      if (refHz > maxHz) continue;
      const y = h - padY - (refHz / maxHz) * usableH;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const strokeColor =
      getComputedStyle(canvas).getPropertyValue('--lx-primary').trim() || '#ff7f50';
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.2 * dpr;
    ctx.beginPath();
    pts.forEach((hz, idx) => {
      const x = (idx / (pts.length - 1)) * w;
      const y = h - padY - (Math.min(hz, maxHz) / maxHz) * usableH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }, []);

  useEffect(() => {
    const onResize = () => drawWave();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawWave]);

  const handlePointerMove = useCallback(
    (ev: React.PointerEvent<HTMLDivElement>) => {
      const native = ev.nativeEvent;
      const coalesced =
        typeof native.getCoalescedEvents === 'function' ? native.getCoalescedEvents() : [native];
      const list = coalesced.length > 0 ? coalesced : [native];
      const buf = timestampsRef.current;
      for (const item of list) {
        const ts = item.timeStamp;
        if (buf.length === 0 || ts > buf[buf.length - 1]) {
          buf.push(ts);
        }
      }
      const now = list[list.length - 1].timeStamp;
      // Keep a 1-second sliding window for live Hz
      const cutoff = now - 1000;
      while (buf.length > 0 && buf[0] < cutoff) buf.shift();

      if (buf.length < 3) return;
      setActive(true);
      const spanMs = buf[buf.length - 1] - buf[0];
      if (spanMs < 40) return;

      const hz = Math.round(((buf.length - 1) / spanMs) * 1000);
      if (hz > peakRef.current) peakRef.current = hz;

      // Throttle React state + canvas redraw to ~20 fps so measurement stays overhead-free
      if (now - lastDrawRef.current >= 50) {
        lastDrawRef.current = now;
        const hist = historyRef.current;
        hist.push(hz);
        if (hist.length > 80) hist.shift();
        const mean = Math.round(hist.reduce((a, b) => a + b, 0) / hist.length);
        setCurrentHz(hz);
        setAvgHz(mean);
        setPeakHz(peakRef.current);
        setIntervalMs(hz > 0 ? Number((1000 / hz).toFixed(2)) : 0);
        setSamples((s) => s + list.length);
        drawWave();
      }
    },
    [drawWave],
  );

  const handleReset = useCallback(() => {
    timestampsRef.current = [];
    historyRef.current = [];
    peakRef.current = 0;
    lastDrawRef.current = 0;
    setCurrentHz(0);
    setAvgHz(0);
    setPeakHz(0);
    setIntervalMs(0);
    setSamples(0);
    setActive(false);
    drawWave();
  }, [drawWave]);

  const currentSnap = (): Snapshot => ({ avgHz, peakHz, intervalMs, samples });

  return (
    <div className={styles.card}>
      <div className={styles.metrics}>
        <div className={styles.metricBox}>
          <div className={styles.metricLabel}>
            <Translate id="pollingTool.widget.live" description="Live polling rate label">
              Live Hz
            </Translate>
          </div>
          <div className={`${styles.metricValue} ${styles.metricPrimary}`}>{currentHz} Hz</div>
        </div>
        <div className={styles.metricBox}>
          <div className={styles.metricLabel}>
            <Translate id="pollingTool.widget.avg" description="Average polling rate label">
              Average
            </Translate>
          </div>
          <div className={styles.metricValue}>{avgHz} Hz</div>
        </div>
        <div className={styles.metricBox}>
          <div className={styles.metricLabel}>
            <Translate id="pollingTool.widget.peak" description="Peak polling rate label">
              Peak
            </Translate>
          </div>
          <div className={styles.metricValue}>{peakHz} Hz</div>
        </div>
        <div className={styles.metricBox}>
          <div className={styles.metricLabel}>
            <Translate id="pollingTool.widget.interval" description="Report interval in ms">
              Interval
            </Translate>
          </div>
          <div className={styles.metricValue}>{intervalMs ? `${intervalMs} ms` : '—'}</div>
        </div>
      </div>

      <div
        className={`${styles.pad} ${isHovering ? styles.padHover : ''}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onPointerMove={handlePointerMove}
        role="region"
        aria-label="Mouse polling rate test pad"
      >
        <span className={`${styles.padStatus} ${isHovering ? styles.padStatusLive : ''}`}>
          <span className={styles.padDot} aria-hidden="true" />
          {isHovering ? (
            <Translate id="pollingTool.widget.padLive" description="Status pill when cursor is inside polling rate pad">
              Sampling — move in circles
            </Translate>
          ) : (
            <Translate id="pollingTool.widget.padIdle" description="Status pill before cursor enters polling rate pad">
              Hover here to test
            </Translate>
          )}
        </span>
        <canvas ref={canvasRef} className={styles.canvas} />
        {!active && (
          <span className={styles.padPrompt}>
            <Translate id="pollingTool.widget.prompt" description="Prompt inside polling rate pad">
              Move your mouse in steady circles here for 2–3 seconds
            </Translate>
          </span>
        )}
      </div>

      <div className={styles.toolbar}>
        <div className={styles.btnGroup}>
          <button type="button" className={styles.btn} disabled={avgHz === 0} onClick={() => setSnapA(currentSnap())}>
            <Translate id="pollingTool.widget.saveA" description="Save baseline A (e.g. Bluetooth)">
              Save as Run A (Bluetooth)
            </Translate>
          </button>
          <button type="button" className={styles.btn} disabled={avgHz === 0} onClick={() => setSnapB(currentSnap())}>
            <Translate id="pollingTool.widget.saveB" description="Save comparison B (e.g. USB receiver)">
              Save as Run B (USB / Receiver)
            </Translate>
          </button>
        </div>
        <button type="button" className={styles.btn} onClick={handleReset}>
          <Translate id="pollingTool.widget.reset" description="Reset polling rate tester">
            Reset
          </Translate>
        </button>
      </div>

      {(snapA || snapB) && (
        <div className={styles.snapshots}>
          <div className={styles.snapCard}>
            <div className={styles.snapTitle}>
              <Translate id="pollingTool.widget.runA" description="Run A label">
                Run A (Bluetooth)
              </Translate>
            </div>
            {snapA ? `${snapA.avgHz} Hz avg · ${snapA.peakHz} Hz peak · ${snapA.intervalMs} ms` : '—'}
          </div>
          <div className={styles.snapCard}>
            <div className={styles.snapTitle}>
              <Translate id="pollingTool.widget.runB" description="Run B label">
                Run B (USB / Receiver)
              </Translate>
            </div>
            {snapB ? `${snapB.avgHz} Hz avg · ${snapB.peakHz} Hz peak · ${snapB.intervalMs} ms` : '—'}
          </div>
        </div>
      )}

      <p className={styles.verdict}>
        {avgHz > 0 && avgHz <= 145 ? (
          <Translate
            id="pollingTool.widget.verdict.low"
            description="Verdict when polling rate is <= 145 Hz (typical Bluetooth on macOS)"
            values={{
              hz: avgHz,
              pair: (
                <Link to={pairUrl}>
                  <Translate id="pollingTool.widget.verdict.pairLink" description="Link to Logitech receiver pairing tool">
                    Logitech USB receiver
                  </Translate>
                </Link>
              ),
            }}
          >
            {'Around {hz} Hz — typical for Bluetooth on macOS (often capped at 90–133 Hz, which looks choppy on 120 Hz ProMotion displays). Switching to a {pair} or wired USB usually raises this noticeably.'}
          </Translate>
        ) : avgHz > 145 ? (
          <Translate
            id="pollingTool.widget.verdict.high"
            description="Verdict when polling rate is > 145 Hz"
            values={{
              hz: avgHz,
              app: <Link to={downloadUrl}>LinguaX</Link>,
            }}
          >
            {'Averaging {hz} Hz — your pointer reports smoothly. If wheel scrolling still jumps in steps or pointer speed feels off, tune Smooth Scroll and per-device Pointer Speed with {app}.'}
          </Translate>
        ) : (
          <Translate
            id="pollingTool.widget.verdict.idle"
            description="Default explanation below polling rate pad"
          >
            Uses coalesced pointer events to measure how often macOS receives mouse updates. Compare Bluetooth vs USB receiver by saving Run A and Run B.
          </Translate>
        )}
      </p>
    </div>
  );
}
