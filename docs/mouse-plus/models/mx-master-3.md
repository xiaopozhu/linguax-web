---
id: mx-master-3
title: "MX Master 3 on Mac: Button Mapping"
description: "MX Master 3 owners get all 7 configurable slots, gestures, hardware DPI, and per-app overrides on Mac with LinguaX — no Options+ and no upgrade needed."
sidebar_label: MX Master 3
keywords:
  - mx master 3 mac
  - mx master 3 mac setup
  - mx master 3 button mapping mac
  - mx master 3 push to talk mac
  - mx master 3 thumb button mac
  - mx master 3 side buttons mac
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
          name: 'Do I need to upgrade to the MX Master 3S to get full LinguaX support?',
          acceptedAnswer: { '@type': 'Answer', text: 'No. The MX Master 3 is on the LinguaX recognition list with full HID++ 2.0 profile support — all 7 configurable slots, every gesture type, hardware DPI, and per-app overrides work identically to the 3S. The differences are hardware (the 3S upgraded primary L/R switches to Quiet Clicks and raised max DPI from 4000 to 8000; both share the MagSpeed wheel).' },
        },
        {
          '@type': 'Question',
          name: 'Does the MX Master 3 work on Mac without Logi Options+?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. macOS pairs it as a standard HID mouse; LinguaX adds Thumb-button, Scroll Mode, thumb-wheel (WL/WR), side-button mapping, and hardware DPI without Logitech software, with no account and no behavioral telemetry.' },
        },
        {
          '@type': 'Question',
          name: 'How does the MX Master 3 differ from the 3S for mapping purposes?',
          acceptedAnswer: { '@type': 'Answer', text: 'The configurable slot layout is identical: 7 slots (S1, S2, T, M, SM, WL, WR), while primary Left/Right clicks remain native macOS inputs. Both share the MagSpeed wheel; the 3S adds Quiet Clicks on L/R buttons and an 8000 DPI sensor. LinguaX recipes transfer 1:1.' },
        },
        {
          '@type': 'Question',
          name: 'Bluetooth or Unifying / Bolt receiver for the MX Master 3?',
          acceptedAnswer: { '@type': 'Answer', text: 'The original MX Master 3 shipped with the Unifying receiver (MX Master 3 for Business uses Bolt). Both work with LinguaX. Bluetooth is simpler for a single Mac; use a receiver if you want steadier sleep/wake recovery across multiple hosts.' },
        },
      ],
    })}
  </script>
</Head>

# MX Master 3 on Mac — Every Button, Same as the 3S

If you already own an MX Master 3, there is no software reason to upgrade to the 3S. All **7 configurable slots**, every gesture type, hardware DPI control, and every per-app override LinguaX offers on the 3S work identically on the 3 — same named slots, same recipes, same HID++ 2.0 recognition. This guide covers what you can map, three ready-to-copy setups, and how the 3 compares to the 3S.

<PairingWidget receiverHint="unifying" />

<ThemedImage
  alt={"MX Master 3 — LinguaX button slot layout showing all 7 configurable slots: S1/S2 side buttons, T thumb-rest gesture button, M wheel click, SM scroll-mode key, WL/WR thumb-wheel horizontal scroll"}
  sources={{
    light: useBaseUrl('/img/models/mx-master-slots.svg'),
    dark: useBaseUrl('/img/models/mx-master-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the MX Master 3

The MX Master 3 has **7 configurable inputs**, all exposed as named slots in LinguaX (primary Left and Right clicks remain standard macOS inputs):

- **`S1` / `S2` (Side 1 / Side 2)** — the two thumb-side buttons (default Back / Forward). Support Click, Double-Click, 0.5s Long Press, four-directional Drag, and Modifier Hold.
- **`T` (Thumb button)** — the flat button on the thumb rest. Supports Click, Double-Click, 0.5s Long Press (via Logitech HID++), four-directional Drag, and Modifier Hold.
- **`WL` / `WR` (Thumb Wheel Left / Right)** — the horizontal thumb wheel above the side buttons (not a tilting main wheel). LinguaX can bind left and right ticks as **Click** actions (**Click only** — double-click, long press, and directional drag do not apply to `WL`/`WR`). Leave them unmapped for normal horizontal scrolling.
- **`SM` (Scroll Mode)** — the small button behind the wheel that toggles MagSpeed between ratchet and free-spin. You can remap `SM` or assign LinguaX's dedicated **Toggle Scroll Wheel Mode** action to any slot.
- **`M` (Wheel click)** — the middle button, with the full gesture set.

Full slot vocabulary is documented in [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping); gesture semantics are in [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping).

## Why Mac users choose LinguaX over Options+

- **Zero-latency push-to-talk via Modifier Hold.** **Modifier Hold** injects `Fn (Globe)` or a chosen Left/Right `Command`, `Control`, `Shift`, or `Option` key immediately on press and releases on let-go — built for macOS Dictation, Typeless, Wispr Flow, superwhisper, and one-handed `⌘`-click workflows.
- **Four-directional Drag on every standard button.** Put four-directional Drag (`Release`, `Threshold`, or `Interval` trigger modes) with an on-screen indicator on `T`, `S1`, `S2`, `M`, or `SM` — not just the thumb button.
- **Per-app overrides by bundle ID.** In **Mouse → APP SCOPE**, bind different button actions or toggle Smooth Scrolling per app in Zoom, Terminal, VS Code, or your browser. See [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).
- **Hardware DPI and SmartShift without Options+.** Adjust hardware **DPI** directly in **Mouse → Pointer & Scroll → DEVICE** (auto-restored after sleep/reconnect) and bind **Toggle Scroll Wheel Mode**.
- **Lightweight native app, optional iCloud sync.** ~10 MB native macOS app with no account required and no behavioral telemetry, plus optional **iCloud (CloudKit)** sync across Macs and manual **Import / Export** for mouse mappings.

For a full comparison see [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos).

## Three ready-to-copy setups

### 1. Push-to-talk on the Thumb button (`T`)

Assign `T` → **Modifier Hold** → **Fn (Globe)** (recommended for macOS Dictation, Typeless, superwhisper, and Wispr Flow) or **Right Option** (common for Wispr Flow and superwhisper). Modifier Hold is exclusive to that button so press-and-release timing is instantaneous with no 0.5s delay. If you also want a meeting mute toggle in Zoom or Discord, bind `Click → Keyboard Shortcut` on another slot (Modifier Hold supports modifier keys only, not regular keys like `Space`). Details: [Push-to-Talk on Mac with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. Switch macOS Spaces with a side-button drag

- `S1 · Drag Left` → **Switch Space Left** (`Release` mode)
- `S1 · Drag Right` → **Switch Space Right** (`Release` mode)
- `S1 · Click` → keeps its default Back action

Glide between macOS Spaces with a quick thumb movement, without leaving the mouse.

### 3. App-scoped overrides for design & code (`S2` + Trackpad Zoom)

Use **Mouse → APP SCOPE** to tailor `S2` per app while keeping `WL`/`WR` for horizontal thumb-wheel scrolling:

- **Global:** `S2 · Click` → Forward; `S2 · Long Press` (0.5s) → **Toggle Scroll Wheel Mode** (or area screenshot `⌘ ⇧ 4`)
- **In Figma / Preview / PDF readers:** `S2` → **Gestures & Scrolling → Trackpad Zoom** (hold `S2` and roll the wheel to zoom smoothly)
- **In VS Code / Xcode:** `S2 · Click` → **Developer → Copy File Path**

If you also want automatic or hotkey-driven language switching across apps and websites, LinguaX's separate **Input Sources** module handles **App Rules**, **Web Rules**, and **Shortcuts**: [Auto-switch input source by app or domain on Mac](/docs/input-source/auto-switch-input-source-app-domain-mac).

## Setup in three minutes

1. **Install LinguaX.** Download from [Installation](/docs/getting-started/installation) and drag it to Applications.
2. **Connect the MX Master 3.** Bluetooth pairs in System Settings; the bundled Unifying receiver works out of the box. Need to pair or unpair a Logitech receiver without Options+? Use our [in-browser pairing tool](/tools/pair-logitech-receiver).
3. **Open Mouse in the left sidebar.** LinguaX detects the MX Master 3 automatically via VID:PID + HID++ and displays all 7 configurable slots.
4. **Apply a recipe.** Start with one of the three above and verify the timing with **Test Gestures**.

The [First Run](/docs/getting-started/first-run) guide covers macOS Accessibility and Input Monitoring permission prompts.

## MX Master 3 vs MX Master 3S — is upgrading worth it?

Software-wise, no — both models expose the same 7 configurable slots to LinguaX. The differences are on the hardware side:

| | MX Master 3 | MX Master 3S |
|---|---|---|
| Primary click switches | Standard tactile clicks | Quiet Clicks |
| Scroll wheel | MagSpeed electromagnetic wheel | MagSpeed electromagnetic wheel |
| Max DPI | 4000 | 8000 |
| Weight | 141 g | 141 g |
| Bundled receiver | Unifying (Business edition: Bolt) | Bolt |

If you already own the 3 and are considering the 3S for software reasons, keep the 3 — LinguaX gives you the same capabilities. Upgrade to the 3S if Quiet Clicks or the 8000 DPI sensor matter for your desk, or look at the [MX Master 4](/docs/mouse-plus/models/mx-master-4) if you want the extra index-finger `AR` slot.

## Compatibility notes

- **HID++ 2.0** — full profile support (7 configurable slots, 0.5s Thumb Long Press, per-app overrides, battery reading).
- **Hardware DPI & SmartShift** — adjustable hardware **DPI** in **Mouse → Pointer & Scroll → DEVICE** (auto-restored after sleep/reconnect) plus **Toggle Scroll Wheel Mode**.
- **Battery display** — shown over both Bluetooth (BLE) and receiver connections.
- **Sleep / wake** — auto-recovers; LinguaX re-applies mappings and DPI automatically.
- **Multiple Macs (Easy-Switch)** — the Easy-Switch button pairs with up to three hosts. On each Mac, LinguaX can either run independently or sync settings automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).

## Frequently asked questions

### Do I need to upgrade to the MX Master 3S to get full LinguaX support?

No. The MX Master 3 is on the LinguaX recognition list with full HID++ 2.0 profile support — all 7 configurable slots, every gesture type, hardware DPI, and per-app overrides work identically to the 3S. The differences are hardware (the 3S upgraded primary L/R switches to Quiet Clicks and raised max DPI from 4000 to 8000; both share the MagSpeed wheel).

### Does the MX Master 3 work on Mac without Logi Options+?

Yes. macOS pairs it as a standard HID mouse; LinguaX adds Thumb-button, Scroll Mode, thumb-wheel (`WL`/`WR`), side-button mapping, and hardware DPI without Logitech software, with no account and no behavioral telemetry.

### How does the MX Master 3 differ from the 3S for mapping purposes?

The configurable slot layout is identical: 7 slots (`S1`, `S2`, `T`, `M`, `SM`, `WL`, `WR`), while primary Left/Right clicks remain native macOS inputs. Both share the MagSpeed wheel; the 3S adds Quiet Clicks on L/R buttons and an 8000 DPI sensor. LinguaX recipes transfer 1:1.

### Bluetooth or Unifying / Bolt receiver for the MX Master 3?

The original MX Master 3 shipped with the Unifying receiver (MX Master 3 for Business uses Bolt). Both work with LinguaX. Bluetooth is simpler for a single Mac; use a receiver if you want steadier sleep/wake recovery across multiple hosts.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your MX Master 3 free for 30 days.

## Related docs

- **On Options+ already?** [MX Master 3S: Migrate from Logi Options+](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) — steps apply almost verbatim to the 3.
- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — flagship generation with 8 configurable slots, adding the index-finger Actions Ring (`AR`).
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — Quiet Clicks and 8000 DPI sibling with the same 7-slot mapping surface.
- [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3) — smaller sibling for travel; 4 configurable slots (`S1`, `S2`, `M`, `SM`) with no Thumb button or thumb wheel — side-button recipes transfer directly.
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
