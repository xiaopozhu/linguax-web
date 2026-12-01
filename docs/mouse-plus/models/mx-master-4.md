---
id: mx-master-4
title: "MX Master 4 on Mac: Button Mapping & PTT"
description: "MX Master 4 on Mac: map the Actions Ring, thumb wheel, side buttons, and gestures across all 8 configurable slots with LinguaX — no Options+, no account."
sidebar_label: MX Master 4
keywords:
  - mx master 4 mac
  - mx master 4 mac setup
  - mx master 4 actions ring mac
  - mx master 4 button mapping mac
  - mx master 4 side buttons mac
  - mx master 4 gesture button mac
  - mx master 4 push to talk mac
  - mx master 4 vs 3s
  - mx master 4 not working mac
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
          name: 'Does the MX Master 4 work on macOS without Logi Options+?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. macOS recognises the MX Master 4 as a standard HID mouse for movement and primary clicking. LinguaX adds full HID++ support — Side buttons, Gesture button, Scroll Mode, thumb wheel (WL/WR), Actions Ring (AR), hardware DPI, and Toggle Scroll Wheel Mode — without a Logitech account or Electron background service.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the Actions Ring on the MX Master 4?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A new input on top of the MX Master 4, sitting under your index finger. Logitech ships it as a context-aware trigger for Options+; LinguaX exposes it as the AR slot — a standard configurable button that supports Click, Double-Click, 0.5s Long Press, four-directional Drag, and Modifier Hold like every other standard Mouse slot.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is different between MX Master 4 and MX Master 3S?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Same core layout — thumb rest, MagSpeed wheel, horizontal thumb wheel, and Gesture button — plus one new configurable input, the Actions Ring (AR). The 3S has 7 configurable LinguaX slots (S1, S2, T, M, SM, WL, WR); the 4 has 8, adding AR (primary Left and Right clicks remain standard macOS inputs). Everything you map on the 3S transfers to the 4, with AR added.',
          },
        },
        {
          '@type': 'Question',
          name: 'Bluetooth or Bolt receiver — which is better for MX Master 4 on Mac?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For a single Mac, Bluetooth is simpler. If you switch across Macs or want cleaner sleep/wake recovery, the Bolt receiver is more predictable. LinguaX reads full HID++ over both — Actions Ring and hardware DPI included.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many devices can I pair to one Bolt receiver?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Six per receiver. If you hit the limit and need to unpair an unused device, LinguaX\'s in-browser pairing tool can unpair as well as pair in Chrome or Edge, with no Logitech software required.',
          },
        },
      ],
    })}
  </script>
</Head>

# MX Master 4 on Mac — Full Control with LinguaX

The MX Master 4 is Logitech's flagship desktop mouse — same familiar shell as the 3S plus one new input, the **Actions Ring (`AR`)**, sitting under the index finger. On macOS, LinguaX exposes all **8 configurable slots** (`S1`, `S2`, `T`, `M`, `SM`, `WL`, `WR`, `AR`) directly via HID++, with per-app overrides, directional drag gestures, hardware DPI adjustment, and zero-latency push-to-talk via **Modifier Hold**.

<PairingWidget receiverHint="bolt" />

<ThemedImage
  alt={"MX Master 4 — LinguaX slot layout with the 7-slot MX Master base (M / SM / T / S1 / S2 / WL / WR) plus the new Actions Ring (AR) key for 8 configurable slots (primary L / R are non-configurable)"}
  sources={{
    light: useBaseUrl('/img/models/mx-master-4-slots.svg'),
    dark: useBaseUrl('/img/models/mx-master-4-slots-dark.svg'),
  }}
  width="640"
/>

## What you can map on the MX Master 4

Eight configurable LinguaX slots — the same seven as the 3S, plus `AR` (primary Left and Right clicks are handled natively by macOS):

- **`S1` / `S2` (Side 1 / Side 2)** — the two thumb-side buttons (default Back / Forward). Support Click, Double-Click, 0.5s Long Press, four-directional Drag, and Modifier Hold.
- **`T` (Gesture / Thumb button)** — the flat button on the thumb rest. Logitech renamed the "Thumb button" to "Gesture button" on the 4; LinguaX exposes it as `T`. Supports Click, Double-Click, 0.5s Long Press (via HID++), four-directional Drag, and Modifier Hold.
- **`AR` (Actions Ring key)** — new to the MX Master 4, sitting under the index finger. LinguaX treats `AR` as a standard configurable slot with the full gesture set, so anything you would assign to a side button works here without lifting your index finger from its resting position.
- **`WL` / `WR` (Thumb Wheel Left / Right)** — the horizontal thumb wheel above the side buttons (not a tilting main wheel). LinguaX can bind left and right ticks as **Click** actions (**Click only** — double-click, long press, and directional drag do not apply to `WL`/`WR`). Leave them unmapped to keep smooth horizontal scrolling.
- **`SM` (Scroll Mode)** — the small button behind the wheel that switches between ratchet and free-spin MagSpeed. You can remap `SM` or trigger LinguaX's dedicated **Toggle Scroll Wheel Mode** action from any slot.
- **`M` (Wheel click)** — the middle button, with the full gesture set.

Every standard button slot (`S1`, `S2`, `T`, `M`, `SM`, `AR`) supports Click, Double-Click, 0.5s Long Press, four-directional Drag (`Release` / `Threshold` / `Interval` trigger modes), and Modifier Hold, while `WL`/`WR` supports Click only. See [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping) and [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping).

## Why Mac users choose LinguaX over Options+

- **Zero-latency push-to-talk via Modifier Hold.** **Modifier Hold** injects `Fn (Globe)` or a chosen Left/Right `Command`, `Control`, `Shift`, or `Option` key the instant you press the button and releases the moment you let go — ideal for macOS Dictation, Typeless, Wispr Flow, and superwhisper.
- **Full gesture control on `AR` and every standard button.** Rather than keeping `AR` locked to vendor presets, LinguaX lets `AR`, `T`, `S1`, `S2`, `M`, and `SM` each run Click, Double-Click, 0.5s Long Press, or four-directional Drag (`Release`, `Threshold`, or `Interval` modes) with an on-screen drag indicator.
- **Per-app overrides by bundle ID.** In **Mouse → APP SCOPE**, override specific buttons or toggle Smooth Scrolling per app using bundle IDs — whether or not the app has a pre-built vendor profile. See [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).
- **Hardware DPI and SmartShift without Options+.** Adjust the MX Master 4's hardware **DPI** slider directly in **Mouse → Pointer & Scroll → DEVICE** (auto-restored after sleep/reconnect) and bind **Toggle Scroll Wheel Mode** to switch MagSpeed ratchet and free-spin modes.
- **Lightweight native app, optional iCloud sync.** ~10 MB native macOS app (versus Electron-based vendor suites), with no account required and no behavioral telemetry. Sync configurations across your Macs with optional **iCloud (CloudKit)** sync or back up mouse mappings with **Import / Export** — and optionally enable LinguaX's independent **Keyboard**, **Input Sources**, and **AIx** modules whenever you want them.

Broader writeup: [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos).

## Three ready-to-copy setups

### 1. Push-to-talk on the Gesture button (`T`)

The Gesture button on the 4 sits right where a mechanical PTT switch belongs. **Modifier Hold** turns it into an instantaneous hold-to-talk key (no 0.5s wait; saving Modifier Hold is exclusive to that button so press-and-release timing stays immediate):

1. Open **Mouse** in the left sidebar and pick your MX Master 4 from the device list.
2. On the `T` slot, select **Modifier Hold** → **Fn (Globe)** (recommended for macOS Dictation, Typeless, superwhisper, and Wispr Flow) or **Right Option** (common for Wispr Flow and superwhisper).
3. Want a quick mute toggle in Zoom or Discord instead? Modifier Hold supports modifier keys only (not regular keys like `Space`), so bind `Click → Keyboard Shortcut` on another slot (or inside an App Scope override for Zoom).

Full setup with voice-app choices: [Push-to-Talk on Mac Without a Keyboard](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. Bind Actions Ring (`AR`) to your most-used shortcuts

`AR` sits under the index finger — the fastest extra button on the mouse to reach without shifting your hand:

- `AR · Click` → your launcher shortcut (Raycast, Alfred, or Spotlight) or **Open Application**
- `AR · Long Press` (0.5s) → area screenshot to clipboard (`⌃ ⇧ ⌘ 4`)
- `AR · Drag Up` / `Drag Down` (`Interval` mode) → **Volume Up** / **Volume Down**

Because `AR` is a fresh physical input, it is a great place for high-frequency actions you want off the keyboard.

### 3. Switch macOS Spaces with a side-button drag

Same recipe as the 3S — the 4's `S1` sits at the same thumb angle:

- `S1 · Drag Left` → **Switch Space Left** (`Release` mode)
- `S1 · Drag Right` → **Switch Space Right** (`Release` mode)
- `S1 · Click` → Back (keep the default click action so you don't lose browser navigation)

## Setup in three minutes

1. **Install LinguaX.** Download the ~10 MB build from [Installation](/docs/getting-started/installation) and drag it to Applications.
2. **Connect the MX Master 4.** Pair over Bluetooth in System Settings, or plug in a Bolt receiver. New Bolt receiver? Use the [in-browser pairing tool](/tools/pair-logitech-receiver) — no Options+ install needed.
3. **Open Mouse in the left sidebar.** LinguaX detects the MX Master 4 automatically and displays all 8 configurable slots, `AR` included.
4. **Apply a recipe.** Start with one of the three above and refine using **Test Gestures** in the left column.

First-time permission prompts are covered in [First Run](/docs/getting-started/first-run).

## MX Master 4 vs MX Master 3S

| | MX Master 4 | MX Master 3S |
|---|---|---|
| Configurable slots | **8** (`S1, S2, T, M, SM, WL, WR, AR`) | **7** (`S1, S2, T, M, SM, WL, WR`) |
| Actions Ring | Yes (`AR`) | — |
| Gesture / Thumb button | Yes (`T`, labelled "Gesture button") | Yes (`T`, "Thumb button") |
| MagSpeed wheel + `SM` | Yes | Yes |
| Thumb wheel (`WL` / `WR`) | Yes (Click only when mapped) | Yes (Click only when mapped) |
| Hardware DPI control in LinguaX | Yes (up to 8000 DPI) | Yes (up to 8000 DPI) |
| Battery (LinguaX) | Yes (BLE + Bolt) | Yes (BLE + Bolt) |

If you're already comfortable on the 3S, moving to the 4 is a pure superset — every recipe you use still applies, with `AR` as an extra configurable slot.

## Compatibility notes

- **Firmware:** LinguaX reads HID++ 2.0 from MX Master 4 firmware directly. `AR` is exposed as a standard configurable slot with no separate unlock step.
- **Hardware DPI & SmartShift:** Hardware **DPI** is adjustable in **Mouse → Pointer & Scroll → DEVICE** and auto-restored after sleep/reconnect; **Toggle Scroll Wheel Mode** is available in the action picker.
- **Battery reading:** Shown over Bluetooth (BLE) and Bolt via HID++.
- **Sleep / wake:** Auto-reconnects after macOS sleep; mappings and DPI re-apply automatically.
- **Multi-host Easy-Switch:** The 4's Easy-Switch button pairs with up to three hosts. On each Mac, LinguaX can either run independently with local overrides or stay in sync automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).

## Frequently asked questions

### Does the MX Master 4 work on macOS without Logi Options+?

Yes. macOS recognises the MX Master 4 as a standard HID mouse for movement and primary clicking. LinguaX adds full HID++ support — Side buttons, Gesture button, Scroll Mode, thumb wheel (`WL`/`WR`), Actions Ring (`AR`), hardware DPI, and Toggle Scroll Wheel Mode — without a Logitech account or Electron background service.

### What is the Actions Ring on the MX Master 4?

A new input on top of the MX Master 4, sitting under your index finger. Logitech ships it as a context-aware trigger for Options+; LinguaX exposes it as the `AR` slot — a standard configurable button that supports Click, Double-Click, 0.5s Long Press, four-directional Drag, and Modifier Hold like every other standard Mouse slot.

### What is different between MX Master 4 and MX Master 3S?

Same core layout — thumb rest, MagSpeed wheel, horizontal thumb wheel, and Gesture button — plus one new configurable input, the Actions Ring (`AR`). The 3S has 7 configurable LinguaX slots (`S1`, `S2`, `T`, `M`, `SM`, `WL`, `WR`); the 4 has 8, adding `AR` (primary Left and Right clicks remain standard macOS inputs). Everything you map on the 3S transfers to the 4, with `AR` added.

### Bluetooth or Bolt receiver — which is better for MX Master 4 on Mac?

For a single Mac, Bluetooth is simpler. If you switch across Macs or want cleaner sleep/wake recovery, the Bolt receiver is more predictable. LinguaX reads full HID++ over both — Actions Ring and hardware DPI included.

### How many devices can I pair to one Bolt receiver?

Six per receiver. If you hit the limit and need to unpair an unused device, LinguaX's [in-browser pairing tool](/tools/pair-logitech-receiver) can unpair as well as pair in Chrome or Edge, with no Logitech software required.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your MX Master 4 free for 30 days.

## Related docs

- **Coming from Logi Options+?** The [MX Master 3S migration guide](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) applies to the 4 with the `AR` slot on top.
- **First time mapping side buttons?** [How to Map Mouse Side Buttons on macOS](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos) covers Click, Double-Click, 0.5s Long Press, Directional Drag, Modifier Hold, and per-app overrides.
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — previous generation. Same 7-slot base, minus `AR`.
- [MX Master 3](/docs/mouse-plus/models/mx-master-3) — two generations back. Standard tactile clicks (instead of Quiet Clicks) and 4000 max DPI.
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) — travel-sized sibling. Four configurable slots (`S1`, `S2`, `M`, `SM`); no `AR`, no thumb wheel, no Gesture button.
- All supported models: [Compatible Models overview](/docs/mouse-plus/device-compatibility).
