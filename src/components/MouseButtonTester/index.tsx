import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import styles from './MouseButtonTester.module.css';

type ButtonKey = 0 | 1 | 2 | 3 | 4;

interface ButtonStats {
  count: number;
  chatter: number;
  lastDownAt: number | null;
  minGapMs: number | null;
  pressed: boolean;
}

interface WheelCounts {
  up: number;
  down: number;
  left: number;
  right: number;
}

const BUTTON_ORDER: ButtonKey[] = [0, 2, 1, 3, 4];

function initialButtons(): Record<ButtonKey, ButtonStats> {
  return {
    0: { count: 0, chatter: 0, lastDownAt: null, minGapMs: null, pressed: false },
    1: { count: 0, chatter: 0, lastDownAt: null, minGapMs: null, pressed: false },
    2: { count: 0, chatter: 0, lastDownAt: null, minGapMs: null, pressed: false },
    3: { count: 0, chatter: 0, lastDownAt: null, minGapMs: null, pressed: false },
    4: { count: 0, chatter: 0, lastDownAt: null, minGapMs: null, pressed: false },
  };
}

export default function MouseButtonTester() {
  const downloadUrl = useBaseUrl('/download');
  const [buttons, setButtons] = useState<Record<ButtonKey, ButtonStats>>(initialButtons);
  const [wheel, setWheel] = useState<WheelCounts>({ up: 0, down: 0, left: 0, right: 0 });
  const [thresholdMs, setThresholdMs] = useState(80);
  const [isHovering, setIsHovering] = useState(false);
  const [remappedHint, setRemappedHint] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const isHoveringRef = useRef(false);
  const trapArmedRef = useRef(false);
  const trapIdRef = useRef(`lxbtn_${Math.random().toString(36).slice(2, 8)}`);
  const lastDirectSideAtRef = useRef<Record<3 | 4, number>>({ 3: 0, 4: 0 });
  const thresholdRef = useRef(thresholdMs);
  thresholdRef.current = thresholdMs;
  isHoveringRef.current = isHovering;

  const buttonLabel = (key: ButtonKey): string => {
    switch (key) {
      case 0:
        return translate({ id: 'buttonTool.btn.left', message: 'Left (L)' });
      case 2:
        return translate({ id: 'buttonTool.btn.right', message: 'Right (R)' });
      case 1:
        return translate({ id: 'buttonTool.btn.middle', message: 'Middle (M)' });
      case 3:
        return translate({ id: 'buttonTool.btn.side1', message: 'Side 1 / Back (S1)' });
      case 4:
        return translate({ id: 'buttonTool.btn.side2', message: 'Side 2 / Forward (S2)' });
    }
  };

  const recordPress = useCallback((k: ButtonKey) => {
    const now = performance.now();
    const limit = thresholdRef.current;
    setButtons((prev) => {
      const cur = prev[k];
      const gap = cur.lastDownAt !== null ? Math.round(now - cur.lastDownAt) : null;
      const isBounce = gap !== null && gap < limit;
      const minGapMs = gap === null ? cur.minGapMs : cur.minGapMs === null ? gap : Math.min(cur.minGapMs, gap);
      return {
        ...prev,
        [k]: {
          count: cur.count + 1,
          chatter: cur.chatter + (isBounce ? 1 : 0),
          lastDownAt: now,
          minGapMs,
          pressed: true,
        },
      };
    });
  }, []);

  const releaseButton = useCallback((k: ButtonKey) => {
    setButtons((prev) => (prev[k].pressed ? { ...prev, [k]: { ...prev[k], pressed: false } } : prev));
  }, []);

  const flashSideButton = useCallback(
    (k: 3 | 4) => {
      recordPress(k);
      window.setTimeout(() => releaseButton(k), 140);
    },
    [recordPress, releaseButton],
  );

  // 兜底：若某些浏览器或映射工具通过前进/后退历史导航触发侧键（不派发 pointerdown），
  // 用同 URL 三槽位 history 哨兵（back / center / forward）在光标位于测试区内时捕获 popstate 并复位；
  // 光标移出测试区后，浏览器工具栏的后退按钮仍可正常离开本页。
  const armTrap = useCallback((fromUserGesture = false) => {
    if (typeof window === 'undefined' || trapArmedRef.current) return;
    if (!fromUserGesture) {
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (!ua?.hasBeenActive) return;
    }

    trapArmedRef.current = true;

    const id = trapIdRef.current;
    const url = window.location.pathname + window.location.search + window.location.hash;
    const origState =
      window.history.state && typeof window.history.state === 'object' ? window.history.state : {};

    window.history.replaceState({ ...origState, __lxTrap: 'back', __lxId: id }, '', url);
    window.history.pushState({ ...origState, __lxTrap: 'center', __lxId: id }, '', url);
    window.history.pushState({ ...origState, __lxTrap: 'forward', __lxId: id }, '', url);
    window.history.back();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onPopStateCapture = (ev: PopStateEvent) => {
      const st = ev.state as { __lxTrap?: string; __lxId?: string } | null;
      if (!st || st.__lxId !== trapIdRef.current) return;

      ev.stopImmediatePropagation();

      if (st.__lxTrap === 'center') {
        return;
      }

      if (st.__lxTrap === 'back') {
        if (isHoveringRef.current) {
          const now = performance.now();
          if (now - lastDirectSideAtRef.current[3] > 120) {
            flashSideButton(3);
          }
          window.history.forward();
        } else {
          trapArmedRef.current = false;
          window.history.back();
        }
        return;
      }

      if (st.__lxTrap === 'forward') {
        if (isHoveringRef.current) {
          const now = performance.now();
          if (now - lastDirectSideAtRef.current[4] > 120) {
            flashSideButton(4);
          }
        }
        window.history.back();
      }
    };

    const onPointerUpGlobal = (ev: PointerEvent) => {
      const k = ev.button as ButtonKey;
      if ((ev.button === 3 || ev.button === 4) && isHoveringRef.current) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      if (!(k in initialButtons())) return;
      releaseButton(k);
    };

    const onMouseUpGlobal = (ev: MouseEvent) => {
      const k = ev.button as ButtonKey;
      if ((ev.button === 3 || ev.button === 4) && isHoveringRef.current) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      if (!(k in initialButtons())) return;
      releaseButton(k);
    };

    const onAuxClickCapture = (ev: MouseEvent) => {
      if ((ev.button === 3 || ev.button === 4) && isHoveringRef.current) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    };

    const onKeyDownCapture = (ev: KeyboardEvent) => {
      if (!isHoveringRef.current) return;
      const isBack =
        ev.key === 'BrowserBack' ||
        (ev.metaKey && !ev.shiftKey && !ev.altKey && (ev.code === 'BracketLeft' || ev.code === 'ArrowLeft'));
      const isFwd =
        ev.key === 'BrowserForward' ||
        (ev.metaKey && !ev.shiftKey && !ev.altKey && (ev.code === 'BracketRight' || ev.code === 'ArrowRight'));
      if (isBack || isFwd) {
        ev.preventDefault();
        ev.stopPropagation();
        setRemappedHint(true);
        const k: 3 | 4 = isBack ? 3 : 4;
        lastDirectSideAtRef.current[k] = performance.now();
        flashSideButton(k);
      }
    };

    const onBlur = () => {
      setButtons((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const k of BUTTON_ORDER) {
          if (next[k].pressed) {
            next[k] = { ...next[k], pressed: false };
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    };

    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      setWheel((prev) => ({
        up: prev.up + (ev.deltaY < 0 ? 1 : 0),
        down: prev.down + (ev.deltaY > 0 ? 1 : 0),
        left: prev.left + (ev.deltaX < 0 ? 1 : 0),
        right: prev.right + (ev.deltaX > 0 ? 1 : 0),
      }));
    };

    window.addEventListener('popstate', onPopStateCapture, true);
    window.addEventListener('pointerup', onPointerUpGlobal, true);
    window.addEventListener('mouseup', onMouseUpGlobal, true);
    window.addEventListener('auxclick', onAuxClickCapture, true);
    window.addEventListener('keydown', onKeyDownCapture, true);
    window.addEventListener('blur', onBlur);
    el.addEventListener('wheel', onWheel, { passive: false });

    armTrap(false);

    return () => {
      window.removeEventListener('popstate', onPopStateCapture, true);
      window.removeEventListener('pointerup', onPointerUpGlobal, true);
      window.removeEventListener('mouseup', onMouseUpGlobal, true);
      window.removeEventListener('auxclick', onAuxClickCapture, true);
      window.removeEventListener('keydown', onKeyDownCapture, true);
      window.removeEventListener('blur', onBlur);
      el.removeEventListener('wheel', onWheel);
    };
  }, [armTrap, flashSideButton, releaseButton]);

  // 统一在 pointerdown 记录全部 5 个按键（L/M/R/S1/S2）：
  // 按 W3C Pointer Events 规范，对 pointerdown 调用 preventDefault() 会阻止浏览器默认前进/后退，
  // 同时也会抑制后续兼容 mousedown，因此必须在 pointerdown 本身记录按键而不是等到 mousedown。
  const handlePointerDown = useCallback(
    (ev: React.PointerEvent<HTMLDivElement>) => {
      ev.preventDefault();
      armTrap(true);
      const k = ev.button as ButtonKey;
      if (!(k in initialButtons())) return;
      if (k === 3 || k === 4) {
        lastDirectSideAtRef.current[k] = performance.now();
      }
      recordPress(k);
    },
    [armTrap, recordPress],
  );

  const handleReset = useCallback(() => {
    setButtons(initialButtons());
    setWheel({ up: 0, down: 0, left: 0, right: 0 });
    setRemappedHint(false);
  }, []);

  const partClass = (k: ButtonKey) => {
    const s = buttons[k];
    if (s.pressed) return `${styles.btnPart} ${styles.btnPartPressed}`;
    if (s.chatter > 0) return `${styles.btnPart} ${styles.btnPartChatter}`;
    if (s.count > 0) return `${styles.btnPart} ${styles.btnPartSeen}`;
    return styles.btnPart;
  };

  const totalChatter = BUTTON_ORDER.reduce((sum, k) => sum + buttons[k].chatter, 0);
  const sideTested = buttons[3].count > 0 || buttons[4].count > 0;

  return (
    <div className={styles.card}>
      <div className={styles.grid}>
        <div
          ref={stageRef}
          className={`${styles.stage} ${isHovering ? styles.stageHover : ''}`}
          tabIndex={0}
          role="application"
          aria-label="Mouse button test pad"
          onMouseEnter={() => {
            setIsHovering(true);
            armTrap(false);
          }}
          onMouseLeave={() => setIsHovering(false)}
          onPointerDown={handlePointerDown}
          onMouseDown={(ev) => ev.preventDefault()}
          onMouseUp={(ev) => {
            if (ev.button === 3 || ev.button === 4) ev.preventDefault();
          }}
          onAuxClick={(ev) => ev.preventDefault()}
          onContextMenu={(ev) => ev.preventDefault()}
        >
          <span className={`${styles.padStatus} ${isHovering ? styles.padStatusLive : ''}`}>
            <span className={styles.padDot} aria-hidden="true" />
            {isHovering ? (
              <Translate id="buttonTool.widget.padReady" description="Status pill when cursor is inside test card">
                Ready — click any button
              </Translate>
            ) : (
              <Translate id="buttonTool.widget.padIdle" description="Status pill before cursor enters test card">
                Hover here to test
              </Translate>
            )}
          </span>
          <svg viewBox="0 0 180 245" className={styles.mouseSvg} aria-hidden="true">
            <rect x="34" y="16" width="112" height="212" rx="54" className={styles.bodyShell} />
            {/* Left button */}
            <path d="M 36 72 C 36 32 62 18 89 18 L 89 102 L 36 102 Z" className={partClass(0)} />
            <text x="62" y="68" className={styles.svgLabel}>L</text>
            {/* Right button */}
            <path d="M 91 18 C 118 18 144 32 144 72 L 144 102 L 91 102 Z" className={partClass(2)} />
            <text x="118" y="68" className={styles.svgLabel}>R</text>
            {/* Middle wheel */}
            <rect x="81" y="42" width="18" height="44" rx="9" className={partClass(1)} />
            <text x="90" y="68" className={styles.svgLabel}>M</text>
            {/* Side 2 (Forward / upper thumb) */}
            <rect x="20" y="96" width="14" height="34" rx="5" className={partClass(4)} />
            <text x="11" y="117" className={styles.svgLabel}>S2</text>
            {/* Side 1 (Back / lower thumb) */}
            <rect x="20" y="136" width="14" height="34" rx="5" className={partClass(3)} />
            <text x="11" y="157" className={styles.svgLabel}>S1</text>
          </svg>
          <p className={styles.stageHint}>
            <Translate id="buttonTool.widget.padHint" description="Instruction inside the mouse button test pad">
              Click left, right, middle, or side buttons — or scroll here
            </Translate>
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.controls}>
            <label className={styles.thresholdLabel}>
              <Translate id="buttonTool.widget.threshold" description="Label for double-click bounce threshold selector">
                Double-click bounce threshold:
              </Translate>
              <select value={thresholdMs} onChange={(e) => setThresholdMs(Number(e.target.value))}>
                <option value={60}>60 ms</option>
                <option value={80}>80 ms</option>
                <option value={100}>100 ms</option>
              </select>
            </label>
            <button type="button" className={styles.resetBtn} onClick={handleReset}>
              <Translate id="buttonTool.widget.reset" description="Reset button test counters">
                Reset
              </Translate>
            </button>
          </div>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>
                  <Translate id="buttonTool.widget.col.button" description="Table column: button name">
                    Button
                  </Translate>
                </th>
                <th>
                  <Translate id="buttonTool.widget.col.clicks" description="Table column: click count">
                    Clicks
                  </Translate>
                </th>
                <th>
                  <Translate id="buttonTool.widget.col.minGap" description="Table column: shortest click gap">
                    Min gap
                  </Translate>
                </th>
                <th>
                  <Translate id="buttonTool.widget.col.status" description="Table column: health status">
                    Status
                  </Translate>
                </th>
              </tr>
            </thead>
            <tbody>
              {BUTTON_ORDER.map((k) => {
                const s = buttons[k];
                return (
                  <tr key={k} className={s.pressed ? styles.rowPressed : undefined}>
                    <td>{buttonLabel(k)}</td>
                    <td className={styles.num}>{s.count}</td>
                    <td className={styles.num}>{s.minGapMs !== null ? `${s.minGapMs} ms` : '—'}</td>
                    <td>
                      {s.chatter > 0 ? (
                        <span className={styles.badgeWarn}>
                          <Translate
                            id="buttonTool.widget.status.chatter"
                            description="Badge when switch double-click chatter is detected"
                            values={{ n: s.chatter }}
                          >
                            {'{n} bounce'}
                          </Translate>
                        </span>
                      ) : s.count > 0 ? (
                        <span className={styles.badgeOk}>
                          <Translate id="buttonTool.widget.status.ok" description="Badge when button works cleanly">
                            OK
                          </Translate>
                        </span>
                      ) : (
                        <span className={styles.badgeIdle}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className={styles.wheelRow}>
            <span className={`${styles.wheelChip} ${wheel.up ? styles.wheelChipActive : ''}`}>
              ↑ {wheel.up}
            </span>
            <span className={`${styles.wheelChip} ${wheel.down ? styles.wheelChipActive : ''}`}>
              ↓ {wheel.down}
            </span>
            <span className={`${styles.wheelChip} ${wheel.left ? styles.wheelChipActive : ''}`}>
              ← {wheel.left}
            </span>
            <span className={`${styles.wheelChip} ${wheel.right ? styles.wheelChipActive : ''}`}>
              → {wheel.right}
            </span>
          </div>

          <p className={styles.insight}>
            {totalChatter > 0 ? (
              <Translate
                id="buttonTool.widget.insight.chatter"
                description="Insight shown when unintended rapid double-clicks are detected"
                values={{ ms: thresholdMs }}
              >
                {'Unintended clicks under {ms} ms usually mean a worn microswitch. Try clicking slowly 20 times to confirm.'}
              </Translate>
            ) : remappedHint ? (
              <Translate
                id="buttonTool.widget.insight.remapped"
                description="Insight when side buttons arrive as macOS keyboard shortcuts ⌘[/⌘] from a mouse utility"
              >
                Side button detected via ⌘[ / ⌘] shortcut — a mouse utility (such as LinguaX or Logi Options+) is currently remapping your side buttons. Pause it if you want to test raw hardware events.
              </Translate>
            ) : sideTested ? (
              <Translate
                id="buttonTool.widget.insight.sideOk"
                description="Insight shown once S1/S2 side buttons register"
                values={{
                  link: (
                    <Link
                      to={downloadUrl}
                      onClick={() =>
                        trackDownloadCtaClick({
                          source: 'button_test_side_ok',
                          placement: 'button_tester_insight',
                        })
                      }
                    >
                      LinguaX
                    </Link>
                  ),
                }}
              >
                {'Your side buttons register cleanly. macOS ignores them in Finder and most apps — map S1/S2 to Mission Control, Spaces, or Push-to-Talk with {link}.'}
              </Translate>
            ) : (
              <Translate
                id="buttonTool.widget.insight.default"
                description="Default guidance under button table"
              >
                Tip: test your thumb side buttons (S1/S2) and horizontal scroll inside the pad — browser back/forward navigation is blocked while your cursor is inside.
              </Translate>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
