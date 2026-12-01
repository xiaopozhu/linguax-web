---
title: Gesture Mapping
description: "Bind Click, Double-Click, 0.5s Long Press, four-way Directional Drag (Release / Threshold / Interval), and Modifier Hold on mouse buttons in macOS."
image: /img/linguax-mouse.png
keywords:
  - mouse gesture mapping mac
  - mouse swipe gestures macos
  - long press mouse button mac
  - directional drag mouse gesture
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Gesture Mapping

A single mouse button can drive up to seven distinct actions without feeling crowded. In LinguaX's **Mouse** workspace, each button slot exposes **Button Press** gestures (`Click`, `Double-Click`, `Long Press`, `Modifier Hold`) and four **Directional Drag** gestures (`Drag Up`, `Drag Down`, `Drag Left`, `Drag Right`).

## How gestures resolve on one button

LinguaX evaluates **Modifier Hold** first — if it is bound on that button, the modifier activates immediately on press with zero delay. Otherwise, LinguaX distinguishes quick taps, stationary holds (0.5s), and directional movement cleanly:

```mermaid
flowchart TD
    P[Button pressed] --> MH{Modifier Hold<br/>bound on this slot?}
    MH -- Yes --> MHF[Inject modifier immediately<br/>release the instant button lets go]
    MH -- No --> MV{Moved past drag threshold<br/>while holding?}
    MV -- Yes --> DR[Directional Drag<br/>Up / Down / Left / Right]
    MV -- No --> HD{Held ≥ 0.5s<br/>without moving?}
    HD -- Yes --> LP[Long Press action]
    HD -- No --> DC{Pressed twice within<br/>double-click window?}
    DC -- Yes --> DCK[Double-Click action]
    DC -- No --> CK[Click action]
```

<ThemedImage
  alt={"LinguaX Mouse workspace showing Side 2 Button Press gestures (Click, Double-Click, Long Press, Modifier Hold) and Directional Drag rows"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Gesture types

- **Click** — single quick press and release.
- **Double-Click** — two presses within macOS's double-click window.
- **Long Press** — press and hold still for **0.5 seconds** to fire a secondary action. On the `Thumb` (`T`) slot, Long Press requires a recognized Logitech HID++ connection.
- **Directional Drag (`Drag Up` / `Drag Down` / `Drag Left` / `Drag Right`)** — hold the button and move the mouse in one of four directions; an on-screen mode indicator shows the active drag state.
- **Modifier Hold** — injects **Fn (Globe)** or a chosen **Left / Right** `Command`, `Control`, `Shift`, or `Option` key for as long as the button stays pressed. Saving Modifier Hold replaces other gestures on that same button so press-and-release timing stays instantaneous.

:::note Wheel-tilt and thumbwheel slots (`WL` / `WR`)
The `WL` and `WR` slots support **Click** only. When unmapped, holding a tilting wheel continues scrolling smoothly in that direction.
:::

## Directional drag trigger modes

Directional drags support three trigger modes so you can match the feel to the action:

| Trigger mode | When the action fires | Best used for |
| --- | --- | --- |
| **Release** | Once when you release the button after dragging in a direction | Discrete one-shot actions: **Mission Control**, **Show Desktop**, **Switch Space Left / Right**, **Lock Screen** |
| **Threshold** | Immediately as soon as your drag crosses the distance threshold (no need to release first) | Fast navigation where immediate feedback feels snappier (switching tabs or Spaces) |
| **Interval** | Repeats at a steady interval while you keep holding past the threshold | Stepwise controls: **Volume Up / Down**, repeated **Next / Previous Tab**, or stepped zooming |

## Example: stacking four gestures cleanly on one button

A clean way to keep gestures memorable without accidental triggers is to pair fast navigation on Click with spatial actions on Drag:

| Gesture on `S2` | Action | Mental model |
| --- | --- | --- |
| `S2 · Click` | **Forward** (or **Back**) | Everyday instant tap |
| `S2 · Long Press` (0.5s) | **Copy File Path** or **Mission Control** | Deliberate hold, no hand movement |
| `S2 · Drag Left` | **Switch Space Left** (Release) | Push desktop left |
| `S2 · Drag Right` | **Switch Space Right** (Release) | Push desktop right |

Keep **Modifier Hold** on its own dedicated button (for example `S1` or `T`) whenever you want zero-latency push-to-talk or one-handed `⌘`-click.

## Side-button scrolling and Trackpad Zoom

- **Trackpad Zoom:** Assign **Gestures & Scrolling → Trackpad Zoom** to a mouse button, then hold that button and scroll the wheel to zoom smoothly in browsers, PDFs, and design canvases.
- **Side-button scrolling:** On compatible Logitech mice (such as **Logi Lift**), holding a configured side button while scrolling the wheel triggers smooth horizontal scrolling or zoom.

## Verify with Test Gestures

Use **Test Gestures** in the left column of the **Mouse** workspace whenever you tune multi-gesture buttons so you can feel the 0.5s long-press window and drag directions before using them in live apps.

## Related docs

- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Mouse Issues Troubleshooting](/docs/troubleshooting/mouse-issues)
