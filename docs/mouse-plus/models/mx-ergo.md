---
id: mx-ergo
title: "MX Ergo on Mac: Side-Button Mapping"
description: "MX Ergo trackball on Mac — get smooth scrolling, Pointer Speed, and click-based side-button mapping via LinguaX's Universal HID engine, without Options+."
sidebar_label: MX Ergo
keywords:
  - mx ergo mac
  - mx ergo mac setup
  - mx ergo button mapping mac
  - mx ergo push to talk mac
  - trackball mac
  - logitech trackball mac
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
          name: 'Does the MX Ergo work on Mac without Logi Options+?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. macOS pairs the MX Ergo as a standard HID mouse over Bluetooth or a Unifying receiver. LinguaX adds smooth scrolling, per-device Pointer Speed, per-app overrides, and click-based side-button and wheel-click mapping via its Universal HID engine — no Options+ and no account required.' },
        },
        {
          '@type': 'Question',
          name: 'What makes voice dictation so comfortable on a trackball?',
          acceptedAnswer: { '@type': 'Answer', text: 'Trackball users move their fingers rather than their whole arm. Binding a dictation toggle shortcut to a side button lets you dictate long passages without lifting your hand from the ball — a natural fit for voice-first workflows.' },
        },
        {
          '@type': 'Question',
          name: 'What about the Precision (DPI) button next to the ball?',
          acceptedAnswer: { '@type': 'Answer', text: 'The Precision button is handled by the mouse firmware itself for DPI switching. Because the MX Ergo runs on LinguaX\'s Universal HID engine (not the 23-model enhanced recognition list), that button is not exposed as a configurable slot today.' },
        },
        {
          '@type': 'Question',
          name: 'Is the MX Ergo left- or right-handed?',
          acceptedAnswer: { '@type': 'Answer', text: 'The MX Ergo is right-hand only. Left-handed Mac users looking for an ergonomic Logitech option with full HID++ recognition can consider the left-handed Logi Lift.' },
        },
      ],
    })}
  </script>
</Head>

# MX Ergo on Mac — Trackball Side-Button Setup with LinguaX

The MX Ergo is one of the few thumb trackballs still in active production — and because your hand stays planted on the ball, triggering voice dictation or shortcuts from a side button feels effortless. LinguaX gives the MX Ergo smooth scrolling, per-device **Pointer Speed**, per-app overrides, and click-based side-button and wheel-click mapping through its **Universal HID** engine, without installing Logi Options+.

:::info Current recognition status
The MX Ergo is **not in LinguaX's 23-model enhanced recognition list**, so it runs on the **Universal HID** engine:
- **Working today:** smooth scrolling (`Min Step` / `Speed Gain` / `Duration` and independent Reverse Vertical / Horizontal), per-device **Pointer Speed**, per-app overrides by bundle ID (**Mouse → APP SCOPE**), and **click-based mapping** on `S1`, `S2`, and `M`.
- **Requires model-specific HID++ recognition:** extra multi-gesture layers, HID++ hardware DPI slider, and exposing the firmware-controlled Precision (DPI) button as a configurable slot.

Track newly added models in the [Changelog](/docs/reference/changelog) or request support via [hello@linguax.app](mailto:hello@linguax.app).
:::

<PairingWidget receiverHint="unifying" />

<ThemedImage
  alt={"MX Ergo — LinguaX click-based slot layout showing 3 configurable slots (S1, S2, M) via universal HID engine; Precision (DPI) button firmware-controlled and not yet a LinguaX slot"}
  sources={{
    light: useBaseUrl('/img/models/mx-ergo-slots.svg'),
    dark: useBaseUrl('/img/models/mx-ergo-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the MX Ergo today

Through LinguaX's Universal HID engine (no vendor driver or model-specific profile required):

- **`S1` / `S2` (side buttons)** — the two index-side buttons (default Back / Forward). Click-based mapping to any macOS action, built-in preset, Apple Shortcut, or keyboard shortcut.
- **`M` (wheel click)** — the middle button, also available for click-based mapping.
- **Smooth Scrolling & Pointer Speed** — tune global smooth scrolling (`Min Step`, `Speed Gain`, `Duration`), independent vertical/horizontal scroll direction, and per-device **Pointer Speed** in **Mouse → Pointer & Scroll**.

The **Precision button** next to the ball is handled by the trackball's firmware for DPI switching and is not exposed as a configurable slot on Universal HID. The physical hinge tilt (0° or 20°) is hardware-only.

Named-slot vocabulary: [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping).

## Why voice dictation on a trackball feels so natural

On a regular mouse, hitting a shortcut or switching to voice input often pulls your hand off the cursor or shifts your wrist. On a trackball, your hand stays completely stationary on the ball while your fingers tap a side button to start and stop dictation:

- Long-form writing where you speak drafts and type quick edits
- Code reviews where spoken comments beat typing across files
- Email and Slack replies where voice input keeps your wrist neutral
- Video calls where a single side-button click toggles your Zoom or Discord mute shortcut without reaching for the keyboard

More on voice workflows: [Push-to-Talk Voice Typing on Mac with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac) and [Best Push-to-Talk Apps for Mac (2026)](/docs/push-to-talk/best-push-to-talk-app-mac).

## Three ready-to-copy setups

### 1. Tap-to-toggle voice dictation on `S2`

Because the MX Ergo uses click-based Universal HID mapping (and a standard **Keyboard Shortcut** action sends a momentary shortcut rather than holding a key down continuously), pair `S2` with your voice tool's **toggle** shortcut:

- Configure a toggle shortcut in your voice app (for example macOS Dictation, Typeless, Wispr Flow, or superwhisper)
- Assign `S2 · Click` → **Keyboard Shortcut** → that toggle shortcut (tap once to start dictating, tap again to stop)

Your hand stays resting on the ball while you speak, with zero wrist travel.

### 2. Screenshot on wheel click (`M`)

Wheel click on a trackball is easy to press without nudging the cursor off target:

- `M · Click` → area screenshot (`⌘ ⇧ 4`) or screenshot toolbar (`⌘ ⇧ 5`)

### 3. Per-app side-button overrides (`Mouse → APP SCOPE`)

Keep everyday Back / Forward navigation globally, then swap `S1` and `S2` automatically in the apps where you need faster actions:

- **Global:** `S1 · Click` → Back; `S2 · Click` → **Switch Space Right** (or Forward)
- **In Zoom / Discord:** `S2 · Click` → Mute toggle shortcut (for example `⌘ ⇧ A` in Zoom)
- **In VS Code / Xcode:** `S2 · Click` → **Developer → Copy File Path**

Configuration reference: [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Setup in three minutes

1. **Install LinguaX** from [Installation](/docs/getting-started/installation).
2. **Pair the MX Ergo.** Bluetooth works cleanly for a single Mac; if your unit uses a Unifying receiver, that works too. Need to pair or unpair a Logitech receiver without Options+? Use our [in-browser pairing tool](/tools/pair-logitech-receiver).
3. **Open Mouse in the left sidebar.** LinguaX detects the MX Ergo via Universal HID; assign click-based actions to `S1`, `S2`, and `M`, and tune Smooth Scrolling and Pointer Speed in **Pointer & Scroll**.
4. **Add your first App Scope override.** Start with a voice dictation toggle or a Zoom mute shortcut on `S2`.

The [First Run](/docs/getting-started/first-run) guide covers macOS Accessibility and Input Monitoring permission prompts.

## MX Ergo vs a regular mouse for productivity

| | Regular mouse | MX Ergo (trackball) |
|---|---|---|
| Arm & wrist travel | Moderate | Minimal (hand stays planted) |
| Desk footprint | Needs mouse movement area | Fixed trackball footprint |
| Learning curve | None | ~2 days |
| Precision cursor work | Faster | Slower (helped by firmware Precision toggle) |
| LinguaX recognition tier | Model-dependent (23 enhanced models) | Universal HID (smooth scroll, Pointer Speed, click mapping) |

If most of your Mac day is writing, reading, and voice dictation, the MX Ergo's stationary posture is hard to beat. If you want multi-gesture buttons (`Modifier Hold`, 0.5s Long Press, four-directional Drag) and full HID++ recognition on an ergonomic Logitech device, compare it with the [Logi Lift](/docs/mouse-plus/models/logitech-lift).

## Compatibility notes

- **Bluetooth + Unifying receiver** — both work with LinguaX's Universal HID engine.
- **Smooth scrolling & Pointer Speed** — full access to global Smooth Scroll sliders (`Min Step`, `Speed Gain`, `Duration`), independent Reverse Vertical / Horizontal, and per-device **Pointer Speed**.
- **Two Easy-Switch hosts** — supported in mouse firmware; on each Mac, LinguaX can run independently or sync settings automatically via optional **iCloud (CloudKit)** sync (plus manual **Import / Export** for mouse mappings).
- **Precision (DPI) button** — handled by mouse firmware; not exposed as a configurable slot on Universal HID.
- **Battery** — reported via Bluetooth (BLE Battery Service) when connected over Bluetooth; not available over Unifying without HID++ model recognition.
- **Physical tilt** — 0° / 20° hardware hinge only.
- **Sleep / wake** — reconnects automatically and re-applies mappings.

## Frequently asked questions

### Does the MX Ergo work on Mac without Logi Options+?

Yes. macOS pairs the MX Ergo as a standard HID mouse over Bluetooth or a Unifying receiver. LinguaX adds smooth scrolling, per-device Pointer Speed, per-app overrides, and click-based side-button and wheel-click mapping via its Universal HID engine — no Options+ and no account required.

### What makes voice dictation so comfortable on a trackball?

Trackball users move their fingers rather than their whole arm. Binding a dictation toggle shortcut to a side button lets you dictate long passages without lifting your hand from the ball — a natural fit for voice-first workflows.

### What about the Precision (DPI) button next to the ball?

The Precision button is handled by the mouse firmware itself for DPI switching. Because the MX Ergo runs on LinguaX's Universal HID engine (not the 23-model enhanced recognition list), that button is not exposed as a configurable slot today.

### Is the MX Ergo left- or right-handed?

The MX Ergo is right-hand only. Left-handed Mac users looking for an ergonomic Logitech option with full HID++ recognition can consider the left-handed [Logi Lift](/docs/mouse-plus/models/logitech-lift).

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up your MX Ergo free for 30 days.

## Related docs

- [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac) — voice-first workflows on macOS.
- [Best Push-to-Talk Apps for Mac (2026)](/docs/push-to-talk/best-push-to-talk-app-mac) — compare voice tools to pair with your trackball.
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) — vertical mouse on the 23-model HID++ recognition list (available in left- and right-handed variants).
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — full-size desktop mouse with 7 configurable HID++ slots.
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
