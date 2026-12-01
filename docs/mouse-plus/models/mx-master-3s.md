---
id: mx-master-3s
title: "MX Master 3S on Mac: Button Mapping"
description: "The MX Master 3S has 7 configurable slots on Mac. Map side buttons, thumb button, thumb wheel, and Modifier Hold push-to-talk with LinguaX — no Options+."
sidebar_label: MX Master 3S
keywords:
  - mx master 3s mac
  - mx master 3s mac setup
  - mx master 3s button mapping mac
  - mx master 3s push to talk mac
  - mx master 3s side buttons mac
  - mx master 3s thumb button mac
  - mx master 3s not working mac
---

import PairingWidget from '@site/src/components/PairingWidget';
import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

<Head>
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does the MX Master 3S work on macOS without Logi Options+?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. macOS recognises the MX Master 3S as a standard HID mouse out of the box for movement and primary clicking. LinguaX adds side-button, Thumb-button, thumb-wheel (WL/WR), Scroll Mode, and hardware DPI support without a Logitech account or Electron background service.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I run LinguaX alongside Logi Options+ on the same Mac?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, but you should assign each button in only one tool. If both try to bind the same input, whichever loads last wins and behaviour becomes unpredictable. Most MX Master 3S owners on macOS uninstall Options+ once LinguaX is handling their mapping and DPI.',
          },
        },
        {
          '@type': 'Question',
          name: 'Bluetooth or Bolt receiver — which is better for the MX Master 3S on Mac?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For a single Mac, Bluetooth is simpler and works well. If you switch between multiple computers or want more predictable sleep/wake recovery, the Bolt receiver is often steadier. LinguaX supports full HID++ over both connections.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many devices can I pair to one Bolt receiver?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A Bolt receiver has six pairing slots. If you buy a second MX Master 3S or add a keyboard and hit the limit, unpair an unused device first — LinguaX\'s in-browser pairing tool can unpair as well as pair in Chrome or Edge, no Logitech software required.',
          },
        },
      ],
    })}
  </script>
</Head>

# MX Master 3S on Mac — Full Control with LinguaX

The MX Master 3S has **7 configurable slots** — Side 1 (`S1`), Side 2 (`S2`), Thumb button (`T`), Wheel click (`M`), Scroll Mode (`SM`), and Thumb Wheel Left / Right (`WL` / `WR`), while primary Left and Right clicks remain standard macOS inputs. With LinguaX, you can configure all 7 slots over HID++, adjust hardware DPI, add per-app overrides, and turn the Thumb button into a zero-latency push-to-talk key — without Logi Options+.

<PairingWidget receiverHint="bolt" />

<ThemedImage
  alt={"MX Master 3S — LinguaX button slot layout showing all 7 configurable slots: S1/S2 side buttons, T thumb-rest gesture button, M wheel click, SM scroll-mode key, WL/WR thumb-wheel horizontal scroll"}
  sources={{
    light: useBaseUrl('/img/models/mx-master-slots.svg'),
    dark: useBaseUrl('/img/models/mx-master-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the MX Master 3S

LinguaX exposes every configurable input on the 3S as a named slot, so recipes work consistently across devices in the same family:

- **`S1` / `S2` (Side 1 / Side 2)** — the two thumb-side buttons (default Back / Forward). Support Click, Double-Click, 0.5s Long Press, four-directional Drag, and Modifier Hold.
- **`T` (Thumb button)** — the flat button on the thumb rest, called "Gesture button" in Logitech marketing. Supports Click, Double-Click, 0.5s Long Press (via HID++), four-directional Drag, and Modifier Hold.
- **`WL` / `WR` (Thumb Wheel Left / Right)** — the horizontal thumb wheel above the side buttons (not a tilting main wheel). LinguaX can bind left and right ticks as **Click** actions (**Click only** — double-click, long press, and directional drag do not apply to `WL`/`WR`). Leave `WL`/`WR` unmapped to keep normal horizontal scrolling.
- **`SM` (Scroll Mode)** — the small button behind the wheel that switches between ratchet and free-spin MagSpeed modes. You can remap `SM` or bind LinguaX's dedicated **Toggle Scroll Wheel Mode** action to any slot.
- **`M` (Wheel click)** — the middle button, with the full gesture set.

Every standard button slot (`S1`, `S2`, `T`, `M`, `SM`) supports Click, Double-Click, 0.5s Long Press, four-directional Drag (`Release` / `Threshold` / `Interval` trigger modes), and Modifier Hold, while `WL`/`WR` supports Click only. See [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping) and [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping).

## Why Mac users choose LinguaX over Options+

If you've been using Logi Options+ on macOS, here is what changes when you switch to LinguaX:

- **Zero-latency push-to-talk via Modifier Hold.** **Modifier Hold** injects `Fn (Globe)` or a chosen Left/Right `Command`, `Control`, `Shift`, or `Option` key the instant you press the button and releases as soon as you let go — built for voice typing tools like macOS Dictation, Typeless, Wispr Flow, and superwhisper, or one-handed `⌘`-click workflows.
- **Four-directional Drag on every standard button.** While Options+ centres gesture drags on the thumb button, LinguaX brings four-directional Drag (`Release`, `Threshold`, and `Interval` trigger modes) with an on-screen indicator to `T`, `S1`, `S2`, `M`, and `SM`.
- **Per-app overrides by bundle ID.** In **Mouse → APP SCOPE**, override specific buttons or toggle Smooth Scrolling per app using bundle IDs — whether or not the target app has a vendor profile. See [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).
- **Hardware DPI and SmartShift without Options+.** Adjust hardware **DPI** directly in **Mouse → Pointer & Scroll → DEVICE** (restored automatically after sleep or reconnect) and use **Toggle Scroll Wheel Mode** to switch ratchet and free-spin modes.
- **Lightweight native app, optional iCloud sync.** ~10 MB native macOS app (versus Electron-based vendor suites), with no Logitech account and no behavioral telemetry. Sync settings across Macs via optional **iCloud (CloudKit)** sync or transfer mouse configs via **Import / Export** — alongside independent **Keyboard**, **Input Sources**, and **AIx** modules if you want them.

For a broader comparison see [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos).

## Three ready-to-copy setups

### 1. Push-to-talk on the Thumb button (`T`)

The Thumb button on the 3S sits right where a mechanical PTT switch belongs. **Modifier Hold** makes it instantaneous on press and release (exclusive to that button so there is no 0.5s wait):

1. Open **Mouse** in the left sidebar and pick your MX Master 3S from the device list.
2. On the `T` slot, select **Modifier Hold** → **Fn (Globe)** (recommended for macOS Dictation, Typeless, superwhisper, and Wispr Flow) or **Right Option** (common for Wispr Flow and superwhisper).
3. Need a mute toggle in Zoom or Discord? Because Modifier Hold supports modifier keys only (not regular keys like `Space`), bind `Click → Keyboard Shortcut` on another slot (or inside an App Scope override for Zoom).

Full setup with app choices is in [Push-to-Talk on Mac Without a Keyboard](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. Switch macOS Spaces with a side-button drag

The MX Master 3S sits at a natural angle for horizontal thumb drags. Bind drag gestures on `S1` to macOS Space navigation:

- `S1 · Drag Left` → **Switch Space Left** (`Release` mode)
- `S1 · Drag Right` → **Switch Space Right** (`Release` mode)
- `S1 · Click` → Back (keep the default click action so you don't lose Back navigation)

Now you can glide between Spaces with a quick thumb movement, without reaching for the trackpad.

### 3. App-scoped overrides for design & code (`S2` + Trackpad Zoom)

Use **Mouse → APP SCOPE** to make `S2` adapt to your frontmost app while leaving `WL`/`WR` free for horizontal thumb-wheel scrolling:

- **Global:** `S2 · Click` → Forward; `S2 · Long Press` (0.5s) → **Toggle Scroll Wheel Mode** (or area screenshot `⌘ ⇧ 4`)
- **In Figma / Preview / PDF readers:** `S2` → **Gestures & Scrolling → Trackpad Zoom** (hold `S2` and roll the wheel to zoom smoothly)
- **In VS Code / Xcode:** `S2 · Click` → **Developer → Copy File Path** (and in browsers, bind **Inspect Element**)

Looking for automatic or hotkey-driven language switching across apps and websites? LinguaX handles that in its separate **Input Sources** module (**App Rules**, **Web Rules**, and **Shortcuts**): [Auto-switch input source by app or domain on Mac](/docs/input-source/auto-switch-input-source-app-domain-mac).

## Setup in three minutes

1. **Install LinguaX.** Download the ~10 MB build from [Installation](/docs/getting-started/installation) and drag it to Applications.
2. **Connect the MX Master 3S.** Pair over Bluetooth in System Settings, or plug in a Bolt receiver. New Bolt receiver? Use the [in-browser pairing tool](/tools/pair-logitech-receiver) — no Options+ install required.
3. **Open Mouse in the left sidebar.** LinguaX detects the 3S automatically and shows its 7 configurable slots.
4. **Apply a recipe.** Start with one of the three above and verify the feel with **Test Gestures**.

The first-run walkthrough in [First Run](/docs/getting-started/first-run) covers the Accessibility and Input Monitoring permission prompts macOS shows the first time.

## Compatibility notes

- **Firmware:** LinguaX reads HID++ 2.0 from MX Master 3S firmware over Bluetooth and Bolt.
- **Hardware DPI & SmartShift:** Hardware **DPI** (up to 8000) is adjustable in **Mouse → Pointer & Scroll → DEVICE** and restored automatically after sleep/reconnect; **Toggle Scroll Wheel Mode** is built into the action picker.
- **Battery reading:** Shown over both Bluetooth (BLE) and Bolt connections.
- **Sleep / wake:** The 3S reconnects automatically after macOS sleep; LinguaX re-applies mappings and DPI without manual intervention.
- **Multiple Macs (Easy-Switch):** The 3S's Easy-Switch button toggles between up to three paired hosts. On each Mac, LinguaX can either run independently or sync settings automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).

## Frequently asked questions

### Does the MX Master 3S work on macOS without Logi Options+?

Yes. macOS recognises the MX Master 3S as a standard HID mouse out of the box for movement and primary clicking. LinguaX adds side-button, Thumb-button, thumb-wheel (`WL`/`WR`), Scroll Mode, and hardware DPI support without a Logitech account or Electron background service.

### Can I run LinguaX alongside Logi Options+ on the same Mac?

Yes, but assign each button in only one tool. If both try to bind the same input, whichever loads last wins and behaviour becomes unpredictable. Most MX Master 3S owners on macOS uninstall Options+ once LinguaX is handling their mapping and DPI.

### Bluetooth or Bolt receiver — which is better for the MX Master 3S on Mac?

For a single Mac, Bluetooth is simpler and works well. If you switch between multiple computers or want more predictable sleep/wake recovery, the Bolt receiver is often steadier. LinguaX supports full HID++ over both connections.

### How many devices can I pair to one Bolt receiver?

A Bolt receiver has six pairing slots. If you buy a second MX Master 3S or add a keyboard and hit the limit, unpair an unused device first — LinguaX's [in-browser pairing tool](/tools/pair-logitech-receiver) can unpair as well as pair in Chrome or Edge, no Logitech software required.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your MX Master 3S free for 30 days.

## Related docs

- **Already running Logi Options+?** See the [MX Master 3S migration guide](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) for how to uninstall cleanly and move mappings across.
- **New to side-button mapping?** Read [How to Map Mouse Side Buttons on macOS](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos) for a brand-agnostic walkthrough of gestures and per-app overrides.
- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — flagship generation with 8 configurable slots, adding the index-finger Actions Ring (`AR`).
- [MX Master 3](/docs/mouse-plus/models/mx-master-3) — the previous-generation model. Same 7-slot layout and MagSpeed wheel; standard tactile clicks (instead of Quiet Clicks) and 4000 max DPI.
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) — smaller sibling for travel. Four configurable slots (`S1`, `S2`, `M`, `SM`) with no Thumb button or thumb wheel — side-button recipes transfer directly.
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) — ergonomic vertical mouse with side-button scrolling (note: on Lift, the `T` slot is the top DPI / pointer-speed button rather than a thumb-rest button).
- All supported models: [Compatible Models overview](/docs/mouse-plus/device-compatibility).
