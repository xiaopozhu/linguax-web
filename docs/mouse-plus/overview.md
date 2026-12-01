---
title: Mouse Enhancement for macOS
sidebar_label: Overview
description: "Configure smooth scrolling, button and gesture mapping, per-app overrides, Pointer Speed, and Logitech hardware DPI/SmartShift in LinguaX (~10 MB native)."
image: /img/linguax-mouse.png
keywords:
  - macos mouse enhancement
  - third-party mouse mac
  - smooth scrolling mac
  - mouse button mapping macos
  - lightweight mouse driver alternative mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Mouse Enhancement for macOS

The **Mouse** workspace in LinguaX gives third-party USB and Bluetooth mice native-grade ergonomics on macOS — tunable smooth scrolling, rich button and directional-drag gestures, per-app overrides, per-device Pointer Speed, and native Logitech HID++ hardware controls (DPI, SmartShift wheel mode, and battery) — without vendor drivers, kernel extensions, or an Electron runtime.

## How the Mouse engine fits together

LinguaX handles any standard USB or Bluetooth mouse through its Universal HID path, and unlocks model-specific slots and hardware controls for 23 recognized models over Logitech HID++ or VID:PID profiles:

```mermaid
flowchart LR
    U[Any USB / Bluetooth Mouse] --> H[Universal HID Path<br/>Smooth Scroll · Pointer Speed · Standard Buttons]
    L[Compatible Logitech Mouse<br/>Bluetooth / Bolt / Unifying / Lightspeed / Wired G] --> HP[Logitech HID++ Path<br/>Named Slots · Thumb Long-Press · Hardware DPI · SmartShift · Battery]
    H --> SC[Scope Resolution<br/>Per-App Overrides → Global Baseline]
    HP --> SC
    SC --> APP[Your macOS Apps]
```

<ThemedImage
  alt={"LinguaX Mouse workspace showing MX Master 3S button slots, Side 2 gesture list, and Pointer & Scroll controls including Pointer Speed and hardware DPI"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Core capabilities

- **[Smooth Scrolling](/docs/mouse-plus/fundamentals/smooth-scrolling)** — replace stepped wheel ticks with a tunable inertia curve (**Min Step**, **Speed Gain**, **Duration**), independent **Reverse Vertical / Reverse Horizontal** switches (mouse-only; trackpad untouched), automatic modifier-key pause (`⌘⌥⌃⇧Fn`), and smoother horizontal wheel-tilt / thumbwheel scrolling.
- **[Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)** — map named slots (`M`, `S1–S4`, `T`, `SM`, `WL/WR`, `AR`, `G7–G9`, `Extra 1–5`) to macOS System Features, Apps & Windows, Media Control, Keyboard Shortcuts (including `Fn` combos, standalone `Delete`, and left/right modifiers), **Apple Shortcuts**, **Toggle Scroll Wheel Mode**, and **Modifier Hold**.
- **[Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping)** — stack **Click**, **Double-Click**, **Long Press** (0.5s), and four-way **Directional Drag** (**Release / Threshold / Interval**) on one button, or assign exclusive **Modifier Hold** (`Fn` or left/right `⌘⌥⌃⇧`) for push-to-talk and one-handed modifier workflows.
- **[Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed)** — tune per-device **Pointer Speed** on any mouse, plus independent HID++ hardware **DPI** and **SmartShift** wheel-mode switching on compatible Logitech mice (wireless and wired G-series).
- **[App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)** — keep a clean Global baseline and override **Smooth Scroll on/off** or **button gestures** for specific apps like Xcode, Figma, or browsers.
- **[Device Compatibility](/docs/mouse-plus/device-compatibility)** — driverless baseline for any USB or Bluetooth mouse, plus enhanced profiles for **23 models** (19 Logitech, 2 Razer, 1 Microsoft, plus Apple Magic Mouse 2 recognition).

## Built-in safety and management tools

Look under **CONFIGURATION** in the left column of the **Mouse** workspace:

- **Test Gestures** — live test pad to verify clicks, long-presses, and directional drags immediately (with a shortcut to [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools) if a button is intercepted elsewhere).
- **Import / Export** — export your mouse configuration to a file (default `~/Downloads`) or import with a merge/overwrite preview, in addition to automatic **iCloud sync**.
- **Clear All Configurations** — reset mouse bindings cleanly from **DANGER ZONE** if you want a fresh start.

## Why native matters for a mouse utility

- **~10 MB native macOS app** — runs directly on Apple Silicon and Intel with no bundled browser engine and minimal background CPU.
- **Sleep/wake resilience** — Bluetooth polling pauses while the display sleeps to avoid unwanted wake-ups, and HID++ controls (buttons, DPI, SmartShift) recover automatically after wake or Easy-Switch hand-offs.
- **Clear privacy boundaries** — mouse interception and mapping run locally on your Mac with no account and no behavioral telemetry. See [Privacy and Security](/docs/reference/privacy-and-security).

## Related docs

- [First Run](/docs/getting-started/first-run)
- [How to Map Mouse Side Buttons on macOS](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos)
- [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)
- [Mouse Issues Troubleshooting](/docs/troubleshooting/mouse-issues)
