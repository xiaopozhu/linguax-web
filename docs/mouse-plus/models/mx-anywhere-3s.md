---
id: mx-anywhere-3s
title: "MX Anywhere 3S on Mac: Button Mapping"
description: "The MX Anywhere 3S has 4 configurable slots on Mac — LinguaX unlocks Modifier Hold push-to-talk, Space drags, hardware DPI, and per-app overrides."
sidebar_label: MX Anywhere 3S
keywords:
  - mx anywhere 3s mac
  - mx anywhere 3s mac setup
  - mx anywhere 3s button mapping mac
  - mx anywhere 3s side buttons mac
  - mx anywhere 3s travel mac
  - portable mouse mac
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
          name: 'Does the MX Anywhere 3S have a Thumb button?',
          acceptedAnswer: { '@type': 'Answer', text: 'No. The MX Anywhere line is designed for portability and drops the Thumb button and horizontal thumb wheel that MX Master models have. On the Anywhere 3S you have 4 configurable slots: two side buttons (S1 / S2), wheel click (M), and the Scroll Mode toggle (SM).' },
        },
        {
          '@type': 'Question',
          name: 'Can I still do push-to-talk on the MX Anywhere 3S?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes — assign Modifier Hold to a side button (S2 works well since Forward is used less often than Back). Modifier Hold injects Fn (Globe) or Right Option instantaneously on press and releases on let-go, turning S2 into a zero-latency push-to-talk switch.' },
        },
        {
          '@type': 'Question',
          name: 'Bluetooth or Bolt receiver for a portable mouse?',
          acceptedAnswer: { '@type': 'Answer', text: 'Bluetooth is usually the right call for travel — no dongle to lose. If you dock at a permanent desk with a Bolt receiver, keep the receiver there and use Bluetooth on the road; the Easy-Switch button toggles between up to three paired hosts.' },
        },
        {
          '@type': 'Question',
          name: 'Does LinguaX show battery for the Anywhere 3S?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, via HID++ and Bluetooth (BLE) over either Bluetooth or a Logi Bolt receiver.' },
        },
      ],
    })}
  </script>
</Head>

# MX Anywhere 3S on Mac — Portable Mouse, Full Mapping

The MX Anywhere 3S is the travel-sized sibling of the MX Master line — no Thumb button and no horizontal thumb wheel, yet the **4 configurable slots** it does have (`S1`, `S2`, `M`, `SM`) get every LinguaX gesture type over HID++. Modifier Hold push-to-talk on a side button, Space switching by directional drag, hardware DPI control, and per-app overrides all fit in a mouse you can slip into a laptop sleeve.

<PairingWidget receiverHint="bolt" />

<ThemedImage
  alt={"MX Anywhere 3S — LinguaX button slot layout showing 4 configurable slots (S1, S2, M, SM); no thumb button, no thumb wheel"}
  sources={{
    light: useBaseUrl('/img/models/mx-anywhere-slots.svg'),
    dark: useBaseUrl('/img/models/mx-anywhere-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the MX Anywhere 3S

LinguaX exposes **4 configurable inputs** on the Anywhere 3S, while primary Left and Right clicks remain standard macOS inputs:

- **`S1` / `S2` (Side 1 / Side 2)** — the two thumb-side buttons (default Back / Forward). Support Click, Double-Click, 0.5s Long Press, four-directional Drag (`Release` / `Threshold` / `Interval` trigger modes), and Modifier Hold.
- **`M` (Wheel click)** — the middle button, with the full gesture set.
- **`SM` (Scroll Mode)** — the small button behind the wheel that toggles MagSpeed between ratchet and free-spin. You can remap `SM` or bind LinguaX's dedicated **Toggle Scroll Wheel Mode** action to any slot.

The Anywhere 3S has **no dedicated Thumb button (`T`)** and **no thumb wheel / wheel tilt (`WL`/`WR`)** — the main wheel clicks down for middle-click and does not tilt sideways.

Named-slot vocabulary reference: [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping). Gesture semantics: [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping).

## Why Mac users choose LinguaX over Options+

Even on a compact four-slot mouse, LinguaX covers the workflow gaps that matter most on macOS:

- **Zero-latency push-to-talk via Modifier Hold.** Assign **Modifier Hold** (`Fn (Globe)` or Left/Right `Command`, `Control`, `Shift`, `Option`) to a side button for instantaneous press-and-release voice typing or one-handed `⌘`-click workflows.
- **Four-directional Drag on every slot.** Turn `S1`, `S2`, `M`, or `SM` into four-way Drag gestures (`Release`, `Threshold`, or `Interval` modes) with an on-screen drag indicator.
- **Per-app overrides by bundle ID.** In **Mouse → APP SCOPE**, override side-button actions or toggle Smooth Scrolling per app using bundle IDs. See [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).
- **Hardware DPI and SmartShift without Options+.** Adjust hardware **DPI** directly in **Mouse → Pointer & Scroll → DEVICE** (auto-restored after sleep/reconnect) and bind **Toggle Scroll Wheel Mode**.
- **Lightweight native app, optional iCloud sync.** ~10 MB native macOS app with no account required and no behavioral telemetry — plus optional **iCloud (CloudKit)** sync across Macs, manual **Import / Export** for mouse mappings, and independent **Keyboard**, **Input Sources**, and **AIx** modules if you want them.

Broader writeup: [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos).

## Three ready-to-copy setups for a portable mouse

### 1. Push-to-talk on `S2`

Because the Anywhere line has no Thumb button, `S2` (Forward) is the most natural push-to-talk switch — Forward is used far less often than Back:

- `S2` → **Modifier Hold** → **Fn (Globe)** (recommended for macOS Dictation, Typeless, superwhisper, and Wispr Flow) or **Right Option** (common for Wispr Flow and superwhisper)
- Note: **Modifier Hold** is exclusive on that button (saving it replaces other gestures on `S2`) so press-and-release timing is instantaneous with zero 0.5s wait.
- If you want a mute toggle in Zoom or Discord instead, Modifier Hold supports modifier keys only (not regular keys like `Space`) — use `Click → Keyboard Shortcut` in an App Scope override for Zoom.

Details: [Push-to-Talk Voice Typing on macOS with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. Space switching with `S1` drag

- `S1 · Drag Left` → **Switch Space Left** (`Release` mode)
- `S1 · Drag Right` → **Switch Space Right** (`Release` mode)
- `S1 · Click` → keeps default Back action

Switch between Spaces with a quick thumb movement, without reaching for the trackpad or keyboard.

### 3. App-scoped side-button behaviour (alternative to dedicated PTT)

Use **Mouse → APP SCOPE** to make the same side button adapt to your frontmost app:

- **Global:** `S2 · Click` → Forward; `S2 · Long Press` (0.5s) → area screenshot (`⌘ ⇧ 4`)
- **In Zoom:** `S2 · Click` → Mute shortcut (`⌘ ⇧ A`)
- **In Figma / Preview:** `S2` → **Gestures & Scrolling → Trackpad Zoom** (hold `S2` and scroll to zoom smoothly)
- **In your browser:** `S2 · Double-Click` → Reopen closed tab (`⌘ ⇧ T`)

Configuration reference: [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Setup in three minutes

1. **Install LinguaX** from [Installation](/docs/getting-started/installation).
2. **Pair the mouse.** For travel, Bluetooth is usually simplest — no dongle to lose. Pair via macOS System Settings; the Anywhere 3S supports three Easy-Switch slots so you can also pair a Bolt receiver at a permanent desk using the [in-browser pairing tool](/tools/pair-logitech-receiver).
3. **Open Mouse in the left sidebar.** LinguaX detects the Anywhere 3S via VID:PID + HID++ and displays its 4 configurable slots (`S1`, `S2`, `M`, `SM`).
4. **Apply a recipe.** Start with push-to-talk on `S2` or Space drags on `S1`, and verify with **Test Gestures**.

The [First Run](/docs/getting-started/first-run) guide covers Accessibility and Input Monitoring permission prompts on macOS.

## MX Anywhere 3S vs the MX Master line

| | MX Anywhere 3S | MX Master 3S | MX Master 4 |
|---|---|---|---|
| Size & portability | Compact, travel-ready | Full-size desktop | Full-size desktop |
| Configurable slots | **4** (`S1, S2, M, SM`) | **7** (`S1, S2, T, M, SM, WL, WR`) | **8** (adds `AR`) |
| Thumb button (`T`) | No | Yes (`T`) | Yes (`T`) |
| Thumb wheel (`WL` / `WR`) | No | Yes (`WL` / `WR`) | Yes (`WL` / `WR`) |
| Actions Ring (`AR`) | No | No | Yes (`AR`) |

If your setup is stationary, the MX Master 3S or MX Master 4 adds extra slots for dedicated thumb and index-finger triggers. If you work out of a laptop bag, the Anywhere 3S trades those extra inputs for portability while keeping Modifier Hold, directional drags, hardware DPI, and per-app overrides.

## Compatibility notes

- **HID++ 2.0** — recognised natively with full profile support.
- **Hardware DPI & SmartShift** — adjustable hardware **DPI** (up to 8000) in **Mouse → Pointer & Scroll → DEVICE**, auto-restored after sleep/reconnect, plus **Toggle Scroll Wheel Mode**.
- **Battery** — shown over both Bluetooth (BLE) and Bolt connections.
- **Sleep / wake** — auto-recovers; mappings and DPI re-apply automatically.
- **Three Easy-Switch hosts** — pairs with up to three hosts; on each Mac, LinguaX can run independently or sync settings automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).

## Frequently asked questions

### Does the MX Anywhere 3S have a Thumb button?

No. The MX Anywhere line is designed for portability and drops the Thumb button and horizontal thumb wheel that MX Master models have. On the Anywhere 3S you have 4 configurable slots: two side buttons (`S1` / `S2`), wheel click (`M`), and the Scroll Mode toggle (`SM`).

### Can I still do push-to-talk on the MX Anywhere 3S?

Yes — assign **Modifier Hold** to a side button (`S2` works well since Forward is used less often than Back). Modifier Hold injects `Fn (Globe)` or `Right Option` instantaneously on press and releases on let-go, turning `S2` into a zero-latency push-to-talk switch.

### Bluetooth or Bolt receiver for a portable mouse?

Bluetooth is usually the right call for travel — no dongle to lose. If you dock at a permanent desk with a Bolt receiver, keep the receiver there and use Bluetooth on the road; the Easy-Switch button toggles between up to three paired hosts.

### Does LinguaX show battery for the Anywhere 3S?

Yes, via HID++ and Bluetooth (BLE) over either Bluetooth or a Logi Bolt receiver.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your MX Anywhere 3S free for 30 days.

## Related docs

- [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3) — the previous-generation model; same 4-slot layout (`S1`, `S2`, `M`, `SM`).
- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — flagship desktop mouse with 8 configurable slots including Actions Ring (`AR`).
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — full-size desktop sibling with 7 slots (`S1`, `S2`, `T`, `M`, `SM`, `WL`, `WR`).
- [MX Master 3](/docs/mouse-plus/models/mx-master-3) — earlier desktop generation with the same 7-slot mapping surface.
- [How to Map Mouse Side Buttons on macOS](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos) — brand-agnostic side-button walkthrough; every gesture pattern shown there applies to Anywhere 3S's `S1` and `S2`.
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
