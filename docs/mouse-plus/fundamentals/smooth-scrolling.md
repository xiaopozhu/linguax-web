---
title: Smooth Scrolling
description: "Replace stepped third-party mouse scrolling on macOS with a tunable smooth curve (Min Step, Speed Gain, Duration), modifier pause, and reverse toggles."
image: /img/linguax-smooth-scroll.jpg
keywords:
  - smooth scrolling mac
  - fix jumpy mouse scrolling macos
  - mouse scroll smoothing mac
  - reverse scroll direction mouse mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Smooth Scrolling

Most third-party mouse wheels send coarse, stepped notches on macOS — pages jump several lines at a time instead of gliding like a trackpad. LinguaX intercepts discrete mouse-wheel events and interpolates them along a damped curve in **Mouse → Pointer & Scroll → SMOOTH SCROLL**.

## How the pipeline works

Smoothing applies **only to mouse wheels**. Built-in and external Apple Trackpad continuous scroll events pass through untouched, and holding any modifier key (`⌘`, `⌥`, `⌃`, `⇧`, or `Fn`) temporarily bypasses smoothing so `⌘ + Scroll` zoom and modifier shortcuts stay exact.

```mermaid
flowchart TD
    W[Mouse wheel tick] --> C{Modifier key held?<br/>⌘ ⌥ ⌃ ⇧ Fn}
    C -- Yes --> BP[Pass through raw<br/>zoom & modifier-scroll stay crisp]
    C -- No --> S{Smooth Scroll enabled<br/>for active app?}
    S -- No --> BP
    S -- Yes --> I[Interpolate damped curve<br/>Min Step · Speed Gain · Duration]
    I --> APP[App receives fluid scroll]
    BP --> APP
```

<ThemedImage
  alt={"LinguaX Pointer & Scroll panel showing Smooth Scroll Enabled toggle, Min Step, Speed Gain, Duration sliders, and Reverse Vertical / Reverse Horizontal toggles"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## The three global feel parameters

Three global sliders shape the scrolling curve across every app where smoothing is enabled:

| Parameter | Range | Default | What it controls |
| --- | :---: | :---: | --- |
| **Min Step** | `1.0` – `100.0` | `33.6` | Minimum scroll distance per tick. Lower for fine line-by-line control; raise if single notches feel too small. |
| **Speed Gain** | `1.0` – `10.0` | `2.70` | Overall travel multiplier. Raise to move faster through long documents; lower for tighter stop-and-read control. |
| **Duration** | `1.0` – `5.0` | `4.35` | Inertia/coast tail length. Higher feels closer to a trackpad flick; lower stops crisply with less coasting. |

Click **Reset Defaults** under **ACTIONS** at the bottom of **Pointer & Scroll** to restore defaults at any time.

### Practical starting presets

Change one slider at a time and test for a few minutes in your primary browser and editor:

| Feel profile | Min Step | Speed Gain | Duration | Best for |
| --- | :---: | :---: | :---: | --- |
| **Balanced (Default)** | `33.6` | `2.70` | `4.35` | General browsing, docs, and mixed workflows |
| **Crisp & controlled (Coding)** | `24.0` – `30.0` | `2.0` – `2.4` | `2.5` – `3.2` | Code editors, terminals, and dense tables where overshoot is distracting |
| **Trackpad glide (Reading)** | `35.0` – `45.0` | `2.8` – `3.6` | `4.2` – `4.8` | Long articles, PDFs, Slack threads, and notched office wheels |

## Reverse scroll direction (mouse only)

Under **Pointer & Scroll → GLOBAL SCROLL**, two independent global switches reverse mouse scrolling without affecting your trackpad's macOS Natural Scrolling setting:

- **Reverse Vertical** — flips up/down mouse wheel direction globally.
- **Reverse Horizontal** — flips left/right horizontal scroll (wheel tilt and thumbwheel) independently.

See [Reverse Scroll Direction for the Mouse Only](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac) for the full comparison with macOS defaults.

## Horizontal scrolling, wheel tilt, and side-button scrolling

- **Thumbwheel & wheel tilt (`WL`/`WR`):** Compatible Logitech mice get smooth horizontal scrolling on thumbwheels and tilting wheels. When a tilt direction has no custom action mapped, holding the wheel tilted continues scrolling smoothly.
- **Composed horizontal actions:** You can also map **Gestures & Scrolling → Scroll Left** / **Scroll Right** to any button or gesture.
- **Side-button scrolling & Trackpad Zoom:** On compatible Logitech mice (such as Lift), hold a configured side button and roll the wheel for smooth scrolling or zoom; any mouse can bind **Gestures & Scrolling → Trackpad Zoom** (hold the mapped button and scroll to zoom).

## Per-app overrides

Only the **Smooth Scroll on/off** state can be overridden per app (via **APP SCOPE** in the **Mouse** workspace). **Min Step**, **Speed Gain**, **Duration**, and **Reverse Vertical / Reverse Horizontal** are strictly global. See [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Related docs

- [Fix Choppy Mouse Scrolling on macOS](/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos)
- [Reverse Scroll Direction for the Mouse Only](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [Scroll Test Tool](/tools/mouse-scroll-test)
