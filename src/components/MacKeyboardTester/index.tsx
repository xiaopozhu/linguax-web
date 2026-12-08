import React, { useCallback, useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import styles from './MacKeyboardTester.module.css';

interface KeyDef {
  code: string;
  label: string;
  grow?: number;
}

const MAC_ROWS: KeyDef[][] = [
  [
    { code: 'Escape', label: 'esc', grow: 1.3 },
    { code: 'F1', label: 'F1' },
    { code: 'F2', label: 'F2' },
    { code: 'F3', label: 'F3' },
    { code: 'F4', label: 'F4' },
    { code: 'F5', label: 'F5' },
    { code: 'F6', label: 'F6' },
    { code: 'F7', label: 'F7' },
    { code: 'F8', label: 'F8' },
    { code: 'F9', label: 'F9' },
    { code: 'F10', label: 'F10' },
    { code: 'F11', label: 'F11' },
    { code: 'F12', label: 'F12' },
  ],
  [
    { code: 'Backquote', label: '`' },
    { code: 'Digit1', label: '1' },
    { code: 'Digit2', label: '2' },
    { code: 'Digit3', label: '3' },
    { code: 'Digit4', label: '4' },
    { code: 'Digit5', label: '5' },
    { code: 'Digit6', label: '6' },
    { code: 'Digit7', label: '7' },
    { code: 'Digit8', label: '8' },
    { code: 'Digit9', label: '9' },
    { code: 'Digit0', label: '0' },
    { code: 'Minus', label: '-' },
    { code: 'Equal', label: '=' },
    { code: 'Backspace', label: '⌫', grow: 1.6 },
  ],
  [
    { code: 'Tab', label: '⇥', grow: 1.5 },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[' },
    { code: 'BracketRight', label: ']' },
    { code: 'Backslash', label: '\\', grow: 1.1 },
  ],
  [
    { code: 'CapsLock', label: '⇪', grow: 1.8 },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';' },
    { code: 'Quote', label: "'" },
    { code: 'Enter', label: '↩', grow: 1.8 },
  ],
  [
    { code: 'ShiftLeft', label: '⇧ L', grow: 2.3 },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',' },
    { code: 'Period', label: '.' },
    { code: 'Slash', label: '/' },
    { code: 'ShiftRight', label: '⇧ R', grow: 2.3 },
  ],
  [
    { code: 'ControlLeft', label: '⌃ L', grow: 1.3 },
    { code: 'AltLeft', label: '⌥ L', grow: 1.3 },
    { code: 'MetaLeft', label: '⌘ L', grow: 1.5 },
    { code: 'Space', label: 'Space', grow: 5.2 },
    { code: 'MetaRight', label: '⌘ R', grow: 1.5 },
    { code: 'AltRight', label: '⌥ R', grow: 1.3 },
    { code: 'ArrowLeft', label: '←' },
    { code: 'ArrowUp', label: '↑' },
    { code: 'ArrowDown', label: '↓' },
    { code: 'ArrowRight', label: '→' },
  ],
];

const TOTAL_KEYS = MAC_ROWS.reduce((n, row) => n + row.length, 0);

function describeMacConflict(pressed: Set<string>): string | null {
  const hasCtrl = pressed.has('ControlLeft') || pressed.has('ControlRight');
  const hasOpt = pressed.has('AltLeft') || pressed.has('AltRight');
  const hasCmd = pressed.has('MetaLeft') || pressed.has('MetaRight');
  const hasShift = pressed.has('ShiftLeft') || pressed.has('ShiftRight');

  if (hasCtrl && pressed.has('Space')) {
    return translate({
      id: 'kbdTool.conflict.ctrlSpace',
      message: '⌃ Space is reserved by macOS for switching input sources (and often clashes with Spotlight or IDE autocomplete). Use LinguaX App Rules or direct Input Source shortcuts instead.',
    });
  }
  if (hasCmd && pressed.has('Space')) {
    return translate({
      id: 'kbdTool.conflict.cmdSpace',
      message: '⌘ Space opens Spotlight Search by default on macOS (often reassigned to Raycast/Alfred).',
    });
  }
  if (hasCtrl && (pressed.has('ArrowLeft') || pressed.has('ArrowRight') || pressed.has('ArrowUp'))) {
    return translate({
      id: 'kbdTool.conflict.missionControl',
      message: '⌃ + Arrow keys are bound by macOS Mission Control and Spaces switching. You can also trigger them from mouse side buttons in LinguaX.',
    });
  }
  if (hasShift && hasCmd && (pressed.has('Digit3') || pressed.has('Digit4') || pressed.has('Digit5'))) {
    return translate({
      id: 'kbdTool.conflict.screenshot',
      message: '⇧ ⌘ 3 / 4 / 5 are built-in macOS screenshot shortcuts.',
    });
  }
  if (hasOpt && pressed.has('AltRight')) {
    return translate({
      id: 'kbdTool.conflict.rightOption',
      message: 'Right Option (⌥ R) is a popular Push-to-Talk hold key (Wispr Flow, superwhisper). LinguaX Modifier Hold lets you trigger Right Option or Fn from a mouse side button.',
    });
  }
  return null;
}

export default function MacKeyboardTester() {
  const pttDocUrl = useBaseUrl('/docs/push-to-talk/push-to-talk-voice-typing-mac');
  const [pressed, setPressed] = useState<Set<string>>(() => new Set());
  const [tested, setTested] = useState<Set<string>>(() => new Set());
  const [lastKey, setLastKey] = useState<{ code: string; key: string } | null>(null);
  const [conflict, setConflict] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      // Allow browser reload / dev tools, block Tab/Space scrolling while testing
      if (!ev.metaKey && (ev.code === 'Space' || ev.code === 'Tab' || ev.code.startsWith('Arrow'))) {
        ev.preventDefault();
      }
      setLastKey({ code: ev.code, key: ev.key });
      setPressed((prev) => {
        const next = new Set(prev);
        next.add(ev.code);
        const found = describeMacConflict(next);
        if (found) setConflict(found);
        return next;
      });
      setTested((prev) => {
        if (prev.has(ev.code)) return prev;
        const next = new Set(prev);
        next.add(ev.code);
        return next;
      });
    };
    const onKeyUp = (ev: KeyboardEvent) => {
      setPressed((prev) => {
        if (!prev.has(ev.code)) return prev;
        const next = new Set(prev);
        next.delete(ev.code);
        return next;
      });
    };
    const onBlur = () => setPressed(new Set());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  const handleReset = useCallback(() => {
    setPressed(new Set());
    setTested(new Set());
    setLastKey(null);
    setConflict(null);
  }, []);

  const activeLabels = [...pressed];

  return (
    <div className={styles.card}>
      <div className={styles.hud}>
        <div className={styles.comboBox}>
          <span className={styles.comboBadge}>
            {activeLabels.length > 0
              ? activeLabels.join(' + ')
              : lastKey
                ? `${lastKey.code} (${lastKey.key === ' ' ? 'Space' : lastKey.key})`
                : translate({ id: 'kbdTool.widget.pressAny', message: 'Press any key on your keyboard…' })}
          </span>
          <span className={styles.metaText}>
            {tested.size} / {TOTAL_KEYS}
          </span>
        </div>
        <button type="button" className={styles.resetBtn} onClick={handleReset}>
          <Translate id="kbdTool.widget.reset" description="Reset keyboard tester">
            Reset
          </Translate>
        </button>
      </div>

      <div className={styles.boardWrap}>
        <div
          className={`${styles.board} ${pressed.size > 0 ? styles.boardActive : ''}`}
          role="region"
          aria-label="Mac keyboard visual tester"
        >
          {MAC_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className={styles.row}>
              {row.map((k) => {
                const isPressed = pressed.has(k.code);
                const isTested = tested.has(k.code);
                const cls = isPressed
                  ? `${styles.key} ${styles.keyActive}`
                  : isTested
                    ? `${styles.key} ${styles.keyTested}`
                    : styles.key;
                return (
                  <div key={k.code} className={cls} style={{ flexGrow: k.grow ?? 1 }}>
                    {k.label}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className={`${styles.conflictBox} ${conflict ? styles.conflictWarn : ''}`}>
        {conflict ? (
          <>{conflict}</>
        ) : (
          <Translate
            id="kbdTool.widget.defaultNote"
            description="Default explanation about macOS Fn key and modifier hold"
            values={{
              ptt: (
                <Link to={pttDocUrl}>
                  <Translate id="kbdTool.widget.pttLink" description="Push-to-Talk guide link">
                    Push-to-Talk voice typing guide
                  </Translate>
                </Link>
              ),
            }}
          >
            {'Note: macOS intercepts the hardware Fn (Globe) key before browsers see it, while Left/Right ⌘ ⌥ ⌃ ⇧ report distinctly above. Want hands-free Fn or Right Option hold on a mouse button? See the {ptt}.'}
          </Translate>
        )}
      </div>
    </div>
  );
}
