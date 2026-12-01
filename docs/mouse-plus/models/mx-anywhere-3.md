---
id: mx-anywhere-3
title: "MX Anywhere 3 on Mac: Same Mapping Power as the 3S"
description: "MX Anywhere 3 gets the same 4-slot LinguaX mapping surface as the 3S — Modifier Hold push-to-talk, Space drags, hardware DPI, and per-app overrides."
sidebar_label: MX Anywhere 3
keywords:
  - mx anywhere 3 mac
  - mx anywhere 3 mac setup
  - mx anywhere 3 button mapping mac
  - mx anywhere 3 side buttons mac
  - mx anywhere 3 portable mouse mac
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
          name: 'Is the MX Anywhere 3 still worth using in 2026 with LinguaX?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes — the MX Anywhere 3 is on the LinguaX recognition list with full HID++ 2.0 support. The 3S upgraded to Quiet Clicks and an 8000 DPI sensor, while the configurable slot layout is identical (S1, S2, M, SM). If you already own a 3, there is no software reason to upgrade.' },
        },
        {
          '@type': 'Question',
          name: 'Does the MX Anywhere 3 have a Thumb button?',
          acceptedAnswer: { '@type': 'Answer', text: 'No — neither the Anywhere 3 nor the Anywhere 3S has a Thumb button or horizontal thumb wheel; those are on the MX Master line. On the Anywhere 3 you have 4 configurable slots: S1, S2, M (wheel click), and SM (Scroll Mode toggle).' },
        },
        {
          '@type': 'Question',
          name: 'Can I do push-to-talk on the MX Anywhere 3?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes — assign Modifier Hold to a side button (S2 works well since Forward is used less often than Back). Modifier Hold injects Fn (Globe) or Right Option instantaneously on press and releases on let-go, turning S2 into a zero-latency push-to-talk switch.' },
        },
        {
          '@type': 'Question',
          name: 'Bluetooth or receiver for the MX Anywhere 3?',
          acceptedAnswer: { '@type': 'Answer', text: 'Bluetooth is simplest for travel with no dongle to pack, while a Unifying or Bolt receiver works great at a stationary desk. LinguaX supports full HID++ over both.' },
        },
      ],
    })}
  </script>
</Head>

# MX Anywhere 3 on Mac — Same Mapping Power as the 3S

The MX Anywhere 3 shares the exact same **4 configurable slots** as the 3S: two side buttons (`S1`, `S2`), wheel click (`M`), and the Scroll Mode toggle (`SM`). Because it is on the LinguaX recognition list with full HID++ 2.0 support, Modifier Hold push-to-talk, 0.5s Long Press, four-directional Drag, hardware DPI, per-app overrides, and battery display all work identically. If you already own an Anywhere 3, mapping power is not a reason to upgrade.

<PairingWidget receiverHint="unifying" />

<ThemedImage
  alt={"MX Anywhere 3 — LinguaX button slot layout showing 4 configurable slots (S1, S2, M, SM); no thumb button, no thumb wheel"}
  sources={{
    light: useBaseUrl('/img/models/mx-anywhere-slots.svg'),
    dark: useBaseUrl('/img/models/mx-anywhere-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the MX Anywhere 3

LinguaX exposes **4 configurable inputs** on the Anywhere 3 (primary Left and Right clicks remain standard macOS inputs):

- **`S1` / `S2` (Side 1 / Side 2)** — the two thumb-side buttons (default Back / Forward), supporting Click, Double-Click, 0.5s Long Press, four-directional Drag (`Release` / `Threshold` / `Interval` trigger modes), and Modifier Hold.
- **`M` (Wheel click)** — the middle button, with the full gesture set.
- **`SM` (Scroll Mode)** — the small button behind the wheel that toggles MagSpeed between ratchet and free-spin. You can remap `SM` or bind LinguaX's dedicated **Toggle Scroll Wheel Mode** action to any slot.

The Anywhere line has **no dedicated Thumb button (`T`)** and **no thumb wheel / wheel tilt (`WL`/`WR`)** — the wheel clicks down for middle-click and does not tilt sideways.

Slot vocabulary reference: [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping). Gesture semantics: [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping).

## Why Mac users choose LinguaX over Options+

- **Zero-latency push-to-talk via Modifier Hold.** Assign **Modifier Hold** (`Fn (Globe)` or Left/Right `Command`, `Control`, `Shift`, `Option`) to a side button for instantaneous press-and-release voice typing or one-handed `⌘`-click workflows.
- **Four-directional Drag on every slot.** Turn `S1`, `S2`, `M`, or `SM` into four-way Drag gestures (`Release`, `Threshold`, or `Interval` modes) with an on-screen drag indicator.
- **Per-app overrides by bundle ID.** Override button actions or toggle Smooth Scrolling per app in **Mouse → APP SCOPE** — see [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).
- **Hardware DPI and SmartShift without Options+.** Adjust hardware **DPI** directly in **Mouse → Pointer & Scroll → DEVICE** (auto-restored after sleep/reconnect) and bind **Toggle Scroll Wheel Mode**.
- **Lightweight native app, optional iCloud sync.** ~10 MB native macOS app with no account required and no behavioral telemetry — plus optional **iCloud (CloudKit)** sync across Macs and manual **Import / Export** for mouse mappings.

Broader writeup: [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos).

## Three ready-to-copy setups

### 1. Push-to-talk on `S2`

With no Thumb button on the Anywhere line, `S2` (Forward) is the cleanest push-to-talk switch:

- `S2` → **Modifier Hold** → **Fn (Globe)** (recommended for macOS Dictation, Typeless, superwhisper, and Wispr Flow) or **Right Option** (common for Wispr Flow and superwhisper)
- **Modifier Hold** is exclusive on that button so press-and-release timing is instantaneous with no 0.5s delay.
- Need a mute toggle in Zoom or Discord? Because Modifier Hold supports modifier keys only (not regular keys like `Space`), use `Click → Keyboard Shortcut` in an App Scope override for Zoom.

More: [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. Spaces switching with `S1` drag

- `S1 · Drag Left` → **Switch Space Left** (`Release` mode)
- `S1 · Drag Right` → **Switch Space Right** (`Release` mode)
- `S1 · Click` → keeps default Back action

### 3. App-scoped side-button behaviour (alternative to dedicated PTT)

Use **Mouse → APP SCOPE** so the same side button changes behaviour per frontmost app:

- **Global:** `S2 · Click` → Forward; `S2 · Long Press` (0.5s) → area screenshot (`⌘ ⇧ 4`)
- **In Figma / Preview:** `S2` → **Gestures & Scrolling → Trackpad Zoom** (hold `S2` and scroll to zoom smoothly)
- **In VS Code / Xcode:** `S2 · Click` → **Developer → Copy File Path** (or `S2 · Double-Click` → toggle sidebar shortcut)

Full walkthrough: [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Setup in three minutes

1. **Install LinguaX** from [Installation](/docs/getting-started/installation).
2. **Pair the mouse.** Bluetooth for travel, or Unifying / Bolt for a stationary desk. Need to pair a Logitech receiver without Options+? Use the [in-browser pairing tool](/tools/pair-logitech-receiver).
3. **Open Mouse in the left sidebar.** LinguaX detects the Anywhere 3 via VID:PID + HID++ and displays `S1`, `S2`, `M`, and `SM`.
4. **Apply a recipe.** Start with push-to-talk on `S2` or Space drags on `S1`, and check the feel with **Test Gestures**.

The [First Run](/docs/getting-started/first-run) guide walks through macOS Accessibility and Input Monitoring permission prompts.

## MX Anywhere 3 vs 3S — is upgrading worth it?

Software-wise, no. Same 4 configurable slots, same HID++ profile, same gesture types, and same hardware DPI / SmartShift support in LinguaX:

| | MX Anywhere 3 | MX Anywhere 3S |
|---|---|---|
| Weight | ~99 g | ~99 g |
| Sensor | Darkfield 4000 DPI | Darkfield 8000 DPI |
| Primary click switches | Standard tactile clicks | Quiet Clicks |
| Configurable slots | 4 (`S1, S2, M, SM`) | 4 (`S1, S2, M, SM`) |
| Bundled receiver | Unifying (Business edition: Bolt) | Bolt |

Upgrade if you specifically want Quiet Clicks for shared spaces or an 8000 DPI sensor. Otherwise keep the Anywhere 3.

## Compatibility notes

- **HID++ 2.0** — full profile support.
- **Hardware DPI & SmartShift** — adjustable hardware **DPI** in **Mouse → Pointer & Scroll → DEVICE** (auto-restored after sleep/reconnect) plus **Toggle Scroll Wheel Mode**.
- **Battery** — shown over Bluetooth (BLE) and receiver connections.
- **Sleep / wake** — auto-recovers; mappings and DPI re-apply automatically.
- **Three Easy-Switch hosts** — pairs with up to three hosts; on each Mac, LinguaX can run independently or sync settings automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).

## Frequently asked questions

### Is the MX Anywhere 3 still worth using in 2026 with LinguaX?

Yes — the MX Anywhere 3 is on the LinguaX recognition list with full HID++ 2.0 support. The 3S upgraded to Quiet Clicks and an 8000 DPI sensor, while the configurable slot layout is identical (`S1`, `S2`, `M`, `SM`). If you already own a 3, there is no software reason to upgrade.

### Does the MX Anywhere 3 have a Thumb button?

No — neither the Anywhere 3 nor the Anywhere 3S has a Thumb button or horizontal thumb wheel; those are on the MX Master line. On the Anywhere 3 you have 4 configurable slots: `S1`, `S2`, `M` (wheel click), and `SM` (Scroll Mode toggle).

### Can I do push-to-talk on the MX Anywhere 3?

Yes — assign **Modifier Hold** to a side button (`S2` works well since Forward is used less often than Back). Modifier Hold injects `Fn (Globe)` or `Right Option` instantaneously on press and releases on let-go, turning `S2` into a zero-latency push-to-talk switch.

### Bluetooth or receiver for the MX Anywhere 3?

Bluetooth is simplest for travel with no dongle to pack, while a Unifying or Bolt receiver works great at a stationary desk. LinguaX supports full HID++ over both.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your MX Anywhere 3 free for 30 days.

## Related docs

- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) — newer travel sibling with Quiet Clicks and the same 4-slot layout.
- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — flagship desktop model with 8 configurable slots including Actions Ring (`AR`).
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — full-size desktop mouse with 7 configurable slots (including Thumb button and thumb wheel).
- [MX Master 3](/docs/mouse-plus/models/mx-master-3) — earlier desktop model with the same 7-slot layout as the 3S.
- **On Options+ already?** [Migrate from Logi Options+ (MX Master 3S guide)](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) — steps apply to the Anywhere line too.
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
