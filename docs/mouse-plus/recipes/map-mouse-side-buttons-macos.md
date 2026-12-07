---
title: "Map Mouse Side Buttons on Mac (No Logi Options+)"
sidebar_label: Map mouse side buttons
description: "Remap side buttons, thumb button, and wheel tilt on any USB or Bluetooth mouse on Mac — Back/Forward, Spaces, shortcuts, and per-app rules. No driver."
image: /img/linguax-mouse-settings.png
keywords:
  - map mouse side buttons macos
  - macos remap mouse buttons
  - how to map mouse buttons on mac
  - mx master side button mapping mac
  - macos mouse gestures setup
  - logitech side button mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'Can I remap mouse side buttons on any mouse on macOS?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Basic side-button mapping, smooth scrolling, and Pointer Speed work on any USB or Bluetooth mouse with no driver. On top of that, 23 recognized models (primarily Logitech MX Master, MX Anywhere, G502, M720, M750, M850 L, Lift, and more) unlock interactive button diagrams, extra named slots, and HID++ hardware controls.'}},
    {'@type': 'Question', name: "Why don't my mouse side buttons work by default on macOS?", acceptedAnswer: {'@type': 'Answer', text: 'macOS ships no built-in settings for extra mouse buttons beyond left/right click and basic scroll. Vendor suites fill the gap only for their own brand and often require accounts or heavy background agents. LinguaX handles mapping natively across brands in one ~10 MB app.'}},
    {'@type': 'Question', name: 'Do I need Logi Options+ to remap MX Master side buttons?', acceptedAnswer: {'@type': 'Answer', text: 'No. LinguaX communicates with MX Master 2S/3/3S/4 over Bluetooth and Bolt/Unifying HID++ directly — mapping side buttons, thumb button, Scroll Mode, thumb wheel, hardware DPI, and SmartShift with no Logi Options+ installed.'}},
    {'@type': 'Question', name: 'Can I long-press or swipe a mouse button on Mac?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Most buttons support Click, Double-Click, 0.5s Long Press, four-way Directional Drag (Release / Threshold / Interval), and Modifier Hold. Thumb-button (T) long-press requires a recognized Logitech HID++ mouse, and wheel-tilt slots (WL/WR) support Click only.'}},
    {'@type': 'Question', name: 'Do mappings survive sleep/wake and Bluetooth reconnects?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Bluetooth mice recover automatically after sleep or Easy-Switch channel changes without relaunching LinguaX, and wired Logitech G-series mappings recover cleanly on wake as well.'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to map mouse side buttons on macOS',
  description: 'Remap mouse side buttons, thumb button, and wheel tilt on macOS with LinguaX — no vendor driver, works with any USB or Bluetooth mouse.',
  totalTime: 'PT3M',
  step: [
    {'@type': 'HowToStep', name: 'Install LinguaX and grant permissions', text: 'Install LinguaX (~10 MB native Mac app) and grant Accessibility and Input Monitoring in General → Permissions.'},
    {'@type': 'HowToStep', name: 'Open Mouse and click a button slot', text: 'Open Mouse in the left sidebar and click the target slot on the mouse diagram (Side 1–4, Middle, Thumb, Scroll Mode, WL/WR, AR, or G7–G9).'},
    {'@type': 'HowToStep', name: 'Choose a gesture and action', text: 'Pick Click, Double-Click, Long Press, Directional Drag, or Modifier Hold, then bind a System Feature, App launch, Media Control, Keyboard Shortcut, Apple Shortcut, or Toggle Scroll Wheel Mode.'},
    {'@type': 'HowToStep', name: 'Verify with Test Gestures', text: 'Click Save and verify the binding with Test Gestures on the left, then use it in your daily apps before stacking extra gestures.'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Map Mouse Side Buttons on Mac

macOS ignores extra mouse buttons out of the box. With LinguaX, you can remap side buttons, middle click, thumb buttons, wheel tilt, and model-specific keys on **any USB or Bluetooth mouse** — without vendor drivers, kernel extensions, or forced accounts — and even customize mappings per app.

## What buttons and actions are supported

- **Named slots:** `Middle (M)`, `Side 1–4 (S1–S4)`, `Thumb (T)`, `Scroll Mode (SM)`, `Wheel Tilt / Thumb Wheel (WL/WR)`, `Actions Ring (AR)` on MX Master 4, `G7 / G8 / G9` on G502 models, and `Extra 1–5`. *(Basic features work on any USB/Bluetooth mouse; enhanced diagrams and extra slots cover 23 recognized models.)*
- **Gestures per button:** **Click**, **Double-Click**, **Long Press** (0.5s; `Thumb` long-press requires Logitech HID++), **Drag Up / Down / Left / Right** (**Release / Threshold / Interval**), and exclusive **Modifier Hold** (`Fn` or Left/Right `⌘ ⌥ ⌃ ⇧`). `WL/WR` supports **Click** only.
- **Action categories:** **System Features**, **Apps & Windows** (incl. Open Application), **Document Editing**, **Finder Actions**, **Screenshot & Recording**, **Tabs & Navigation**, **Gestures & Scrolling** (Switch Space, Trackpad Zoom, Scroll Left/Right), **Developer**, **Media Control**, **Automation** (Apple Shortcuts), **Toggle Scroll Wheel Mode** (SmartShift), and **Keyboard Shortcut** (including `Fn` combos, standalone `Delete`/`Forward Delete`, and Left/Right modifiers).

## Step-by-step setup

1. Grant **Accessibility** and **Input Monitoring** in **General → Permissions**.
2. Open **Mouse** in the left sidebar and click the button slot on the mouse diagram.
3. Choose **Global** or pick a specific app in **APP SCOPE**.
4. Click a gesture row (start with **Click**), pick an action from the dropdown on the right, and click **Save**.
5. Click **Test Gestures** on the left to confirm your button registers cleanly.

<ThemedImage
  alt={"LinguaX Mouse workspace showing MX Master 3S slots, APP SCOPE bar, Side 2 gestures, and the expanded Action menu"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## Six real-world side-button recipes

Start with one or two bindings that save hand travel every minute:

| Workflow | Slot & Gesture | Action |
| --- | --- | --- |
| **Browsing & Finder** | `S1 · Click` / `S2 · Click` | **Tabs & Navigation → Back / Forward** |
| **Window & Space switching** | `S2 · Drag Left / Right` (or `T · Drag`) | **Gestures & Scrolling → Switch Space Left / Right** |
| **Instant overview** | `T · Click` or `M · Click` | **System Features → Mission Control** |
| **Developer fast path** | `S2 · Long Press` (0.5s) | **Developer → Copy File Path** or **Open Terminal Here** |
| **Push-to-talk voice input** | `S1 · Modifier Hold` | **Fn** (Dictation / Typeless) or **Right Option** |
| **Design canvas zoom** | `M` or `S2` + wheel | **Gestures & Scrolling → Trackpad Zoom** (hold button + scroll) |

Each different mouse model keeps its own button profile automatically (two units of the exact same model share one profile). You can also back up or share mouse mappings with **Import / Export** on the left, or sync automatically across your Macs via **iCloud**.

## Troubleshooting quick checks

- Confirm **Accessibility** and **Input Monitoring** are **Granted** in **General → Permissions** (see [macOS 27.3 notes](/docs/troubleshooting/permissions-on-macos#macos-27-3) if applicable).
- Click **Buttons or scrolling not working?** below **Test Gestures** if another utility (Logi Options+, BetterMouse, Mac Mouse Fix, SteerMouse) is competing for the same button — see [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools).

## Frequently asked questions

### Can I remap mouse side buttons on any mouse on macOS?

Yes. Smooth scrolling, Pointer Speed, and standard click-based button mapping work on any USB or Bluetooth mouse without a driver. Recognized models (23 in total, primarily Logitech MX Master, MX Anywhere, G502, M720, M750, M850 L, and Lift) add interactive diagrams, extra named slots, and HID++ hardware controls.

### Do I need Logi Options+ to remap MX Master side buttons?

No. LinguaX talks to MX Master 2S/3/3S/4 over Bluetooth and Bolt/Unifying HID++ directly — handling side buttons, the thumb button, Scroll Mode, thumb wheel, hardware DPI, and SmartShift without Logi Options+. See [MX Master 3S Mac Setup Without Logi Options+](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options).

### Can I long-press or swipe a mouse button on Mac?

Yes. Most buttons support Click, Double-Click, 0.5s Long Press, and four-directional drag; thumb-button (`T`) long-press specifically requires a recognized Logitech HID++ model, and `WL/WR` supports Click only.

### Do mappings survive sleep/wake and Bluetooth reconnects?

Yes. Bluetooth devices and wired Logitech G-series mice recover automatically after macOS wakes from sleep without relaunching LinguaX.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and remap your mouse buttons free for 30 days.

## Per-model side-button guides

- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — 8 slots including **Actions Ring (`AR`)**
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) & [MX Master 3](/docs/mouse-plus/models/mx-master-3) — 7 slots with thumb button and thumb wheel
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) & [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3) — compact travel layout
- [Logitech G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) & [G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) — Universal HID side-button setup
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) & [MX Ergo](/docs/mouse-plus/models/mx-ergo) — ergonomic vertical and trackball setups

## Related docs

- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
- [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse Overview](/docs/mouse-plus/overview)
- [Push-to-Talk Voice Typing with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Mac Mouse Fix Alternative for macOS](/docs/comparisons/mac-mouse-fix-alternative-macos)
- [Setup for Developers](/docs/getting-started/setup-for-developers)
