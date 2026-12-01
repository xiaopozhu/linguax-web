---
id: logitech-lift
title: "Logi Lift on Mac: Side-Button Mapping"
description: "Logi Lift on Mac: remap the top DPI key (T) and side buttons, use side-button scrolling, and add Modifier Hold push-to-talk with LinguaX — no Options+."
sidebar_label: Logi Lift
keywords:
  - logi lift mac
  - logi lift mac setup
  - logi lift button mapping mac
  - logitech lift mac
  - vertical mouse mac
  - ergonomic mouse mac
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
          name: 'Does the Logi Lift work on Mac without Logi Options+?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. macOS pairs the Lift as a standard HID mouse over Bluetooth or Bolt receiver. LinguaX has the Lift on its recognition list with full HID++ 2.0 support — including side-button scrolling, top DPI key remapping, and hardware DPI — without Options+ or a Logitech account.' },
        },
        {
          '@type': 'Question',
          name: 'What is the T slot on the Logi Lift?',
          acceptedAnswer: { '@type': 'Answer', text: 'On the Logi Lift, the T slot maps to the top DPI / pointer-speed button behind the scroll wheel (not a thumb-rest button like on MX Master). You can rebind T to any shortcut or gesture, and still adjust hardware DPI anytime inside Mouse → Pointer & Scroll → DEVICE.' },
        },
        {
          '@type': 'Question',
          name: 'Left-handed or right-handed Logi Lift on Mac?',
          acceptedAnswer: { '@type': 'Answer', text: 'Both. Logitech sells a left-handed Lift variant with mirrored button placement. LinguaX exposes the same 4 named slots (S1, S2, M, T) on both variants so recipes transfer cleanly.' },
        },
        {
          '@type': 'Question',
          name: 'Does LinguaX show battery for the Lift?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, via HID++ and Bluetooth (BLE) over either Bluetooth or a Logi Bolt receiver.' },
        },
      ],
    })}
  </script>
</Head>

# Logi Lift on Mac — Vertical Mouse, Side-Button Mapping

The Logi Lift's 57-degree vertical angle is what draws most Mac users to it — a neutral handshake posture that reduces forearm pronation over an 8-hour workday. LinguaX includes the Lift on its 23-model recognition list with full HID++ 2.0 support, so its side buttons, **side-button scrolling**, and top DPI / pointer-speed button (`T`) all support Click, Double-Click, 0.5s Long Press, four-directional Drag, Modifier Hold, hardware DPI, and per-app overrides — without Logi Options+.

<PairingWidget receiverHint="bolt" />

<ThemedImage
  alt={"Logi Lift — LinguaX button slot layout for the vertical mouse showing 4 configurable slots (S1, S2, M, T=top DPI/Pointer Speed key)"}
  sources={{
    light: useBaseUrl('/img/models/lift-slots.svg'),
    dark: useBaseUrl('/img/models/lift-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the Logi Lift

LinguaX exposes **4 configurable inputs** on the Lift, while primary Left and Right clicks remain standard macOS inputs:

- **`S1` / `S2` (Side 1 / Side 2)** — the two thumb-side buttons (default Back / Forward). Support Click, Double-Click, 0.5s Long Press, four-directional Drag (`Release` / `Threshold` / `Interval` trigger modes), Modifier Hold, and **side-button scrolling** (hold a configured side button while rolling the scroll wheel for smooth horizontal scrolling or Trackpad Zoom).
- **`M` (Wheel click)** — the middle button, with the full gesture set.
- **`T` (Top DPI / Pointer Speed button)** — the small button on top of the mouse, behind the scroll wheel (**not** a thumb-rest button like on MX Master). Its factory role is DPI switching; LinguaX exposes it as `T` so you can rebind it to any action or gesture while keeping hardware **DPI** adjustable anytime in **Mouse → Pointer & Scroll → DEVICE**.

Named-slot reference: [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping). Gesture semantics: [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping).

## Why remap the Lift on Mac

The Lift reduces **wrist and forearm** twist, while remapping its buttons cuts down repetitive **keyboard reaches**:

- **Zero-latency push-to-talk on `S2`** — **Modifier Hold** lets you dictate long passages so your typing hands can rest.
- **Space switching on `S1` drag** — replace repeated `⌃ ←` / `⌃ →` reaches with a quick thumb-button drag.
- **Side-button scrolling & Trackpad Zoom** — hold a configured side button and scroll the wheel to pan horizontally across spreadsheets or zoom smoothly in PDFs and Figma without a dedicated thumb wheel.
- **Reclaim the top DPI key (`T`)** — once your hardware DPI is dialed in inside **Mouse → Pointer & Scroll → DEVICE**, turn `T` into screenshot, Mission Control, or an app-specific trigger.

For the trackball alternative, see [MX Ergo](/docs/mouse-plus/models/mx-ergo).

## Three ready-to-copy setups

### 1. Push-to-talk on `S2`

For voice-first, low-strain writing:

- `S2` → **Modifier Hold** → **Fn (Globe)** (recommended for macOS Dictation, Typeless, superwhisper, and Wispr Flow) or **Right Option** (common for Wispr Flow and superwhisper)
- **Modifier Hold** triggers immediately on press and releases on let-go (no 0.5s delay; saving Modifier Hold is exclusive to that button).
- If you also want a mute toggle in Zoom or Discord, Modifier Hold supports modifier keys only (not regular keys like `Space`) — assign `Click → Keyboard Shortcut` to `T` or inside an App Scope override for Zoom.

More: [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. Space switching + side-button scrolling on `S1`

Avoid `⌃ ←` / `⌃ →` keyboard reaches and add horizontal navigation to a vertical mouse:

- `S1 · Drag Left` → **Switch Space Left** (`Release` mode)
- `S1 · Drag Right` → **Switch Space Right** (`Release` mode)
- `S1 · Click` → keeps default Back action
- In Figma, Preview, or spreadsheets (via **Mouse → APP SCOPE**), assign **Gestures & Scrolling → Trackpad Zoom** (or **Scroll Left / Scroll Right**) to take advantage of Lift's **side-button scrolling** while holding a side button and rolling the wheel.

### 3. Reclaim the top DPI button (`T`) for quick captures

Because LinguaX gives you an independent hardware **DPI** slider in **Mouse → Pointer & Scroll → DEVICE**, you don't need to keep the top `T` button reserved for cycling DPI:

- `T · Click` → area screenshot (`⌘ ⇧ 4`) or screenshot toolbar (`⌘ ⇧ 5`)
- `T · Long Press` (0.5s) → **Mission Control** or **Developer → Copy File Path**

Full walkthrough for tailoring `T` per app: [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Setup in three minutes

1. **Install LinguaX** from [Installation](/docs/getting-started/installation).
2. **Pair the Lift.** Bluetooth pairs in System Settings. If your Lift shipped with a Bolt receiver, the [in-browser pairing tool](/tools/pair-logitech-receiver) can pair or unpair the receiver without Logi Options+.
3. **Open Mouse in the left sidebar.** LinguaX detects the Lift via VID:PID + HID++ and displays `S1`, `S2`, `M`, and `T`.
4. **Apply a recipe.** Modifier Hold push-to-talk on `S2` pairs especially well with the Lift because voice input cuts down total typing and wrist strain.

The [First Run](/docs/getting-started/first-run) guide covers macOS Accessibility and Input Monitoring permission prompts.

## Compatibility notes

- **HID++ 2.0** — full profile support on the 23-model recognition list.
- **Side-button scrolling** — supported on Lift (hold a configured side button while scrolling the wheel for smooth horizontal scrolling or Trackpad Zoom).
- **Hardware DPI** — adjustable in **Mouse → Pointer & Scroll → DEVICE** and restored automatically after sleep or reconnect, freeing up the top `T` button for other actions.
- **Vertical angle** — 57 degrees; most users adapt within a couple of days.
- **Left / right-handed variants** — LinguaX exposes the same 4 named slots (`S1`, `S2`, `M`, `T`) on both variants.
- **Bluetooth + Bolt** — both work with full HID++ and battery readout.
- **Three Easy-Switch hosts** — pairs with up to three hosts; on each Mac, LinguaX can run independently or sync settings automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).

## Frequently asked questions

### Does the Logi Lift work on Mac without Logi Options+?

Yes. macOS pairs the Lift as a standard HID mouse over Bluetooth or Bolt receiver. LinguaX has the Lift on its recognition list with full HID++ 2.0 support — including side-button scrolling, top DPI key remapping, and hardware DPI — without Options+ or a Logitech account.

### What is the T slot on the Logi Lift?

On the Logi Lift, the `T` slot maps to the top DPI / pointer-speed button behind the scroll wheel (not a thumb-rest button like on MX Master). You can rebind `T` to any shortcut or gesture, and still adjust hardware DPI anytime inside **Mouse → Pointer & Scroll → DEVICE**.

### Left-handed or right-handed Logi Lift on Mac?

Both. Logitech sells a left-handed Lift variant with mirrored button placement. LinguaX exposes the same 4 named slots (`S1`, `S2`, `M`, `T`) on both variants so recipes transfer cleanly.

### Does LinguaX show battery for the Lift?

Yes, via HID++ and Bluetooth (BLE) over either Bluetooth or a Logi Bolt receiver.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your Logi Lift free for 30 days.

## Related docs

- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — flagship desktop mouse with 8 configurable slots including Actions Ring (`AR`).
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — full-size desktop mouse with 7 slots (`S1`, `S2`, `T`, `M`, `SM`, `WL`, `WR`).
- [MX Ergo](/docs/mouse-plus/models/mx-ergo) — trackball alternative for zero wrist movement.
- [Push-to-Talk on Mac with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac) — low-strain voice workflow for ergonomic mice.
- **On Options+ already?** [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos).
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
