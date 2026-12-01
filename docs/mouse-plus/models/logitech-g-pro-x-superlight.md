---
id: logitech-g-pro-x-superlight
title: "G Pro X Superlight on Mac: Remap Side Buttons"
description: "Use G Pro X Superlight on Mac without G HUB — LinguaX adds smooth scrolling, Pointer Speed, click-based side-button mapping, and per-app overrides."
sidebar_label: G Pro X Superlight
keywords:
  - g pro x superlight mac
  - g pro x superlight mac setup
  - g pro x superlight button mapping mac
  - g pro x superlight without g hub
  - gaming mouse productivity mac
  - lightspeed receiver mac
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
          name: 'Does the G Pro X Superlight work on Mac without G HUB?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. macOS recognises the original G Pro X Superlight as a standard HID mouse over its LIGHTSPEED USB receiver or wired micro-USB cable (note: the original Superlight does not have Bluetooth). LinguaX adds smooth scrolling, per-device Pointer Speed, click-based side-button and wheel-click mapping, and per-app overrides — no G HUB and no Logitech account required.' },
        },
        {
          '@type': 'Question',
          name: 'Can I turn a gaming mouse into a productivity mouse?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes — through LinguaX\'s Universal HID engine, the Superlight gets smooth scrolling, per-device Pointer Speed, click-based mapping on both side buttons (S1 / S2) and wheel click (M), and automatic per-app overrides by bundle ID — enough for tap-to-toggle dictation, screenshots, Space switching, or app-specific shortcuts.' },
        },
        {
          '@type': 'Question',
          name: 'Does LinguaX support the LIGHTSPEED receiver?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. LinguaX reads the Superlight over its LIGHTSPEED USB receiver or wired USB via Universal HID (the original Superlight does not include Bluetooth). Our in-browser pairing tool also supports Logitech receiver pairing without G HUB.' },
        },
        {
          '@type': 'Question',
          name: 'Will LinguaX affect gaming performance?',
          acceptedAnswer: { '@type': 'Answer', text: 'No. LinguaX handles smooth scrolling and side-button events at the OS level, and you can toggle Smooth Scrolling off per app or pause LinguaX globally with the top-right Pause switch whenever you launch a game. Your mouse\'s onboard DPI and polling rate remain untouched.' },
        },
      ],
    })}
  </script>
</Head>

# G Pro X Superlight on Mac — Remap Side Buttons Without G HUB

The G Pro X Superlight is a 63-gram esports mouse built for fast pointer control — and many Mac users keep it on their desk all day for coding, browsing, and writing too. Instead of leaving its two side buttons stuck on Back / Forward or running G HUB in the background, LinguaX gives the Superlight smooth scrolling, per-device **Pointer Speed**, **click-based side-button and wheel-click mapping**, and automatic per-app overrides on macOS — with no G HUB and no account required.

:::info Current recognition status
The G Pro X Superlight is **not in LinguaX's 23-model enhanced recognition list**, so it runs on the **Universal HID** engine:
- **Working today:** smooth scrolling (`Min Step` / `Speed Gain` / `Duration` and independent Reverse Vertical / Horizontal), per-device **Pointer Speed**, per-app overrides by bundle ID (**Mouse → APP SCOPE**), and **click-based mapping** on `S1`, `S2`, and `M`.
- **Requires model-specific HID++ recognition:** richer multi-gesture layers and LIGHTSPEED HID++ battery readout.

Track newly added models in the [Changelog](/docs/reference/changelog) or request support via [hello@linguax.app](mailto:hello@linguax.app).
:::

<PairingWidget receiverHint="lightspeed" />

<ThemedImage
  alt={"G Pro X Superlight — LinguaX click-based slot layout showing 3 configurable slots (S1, S2, M) via universal HID engine"}
  sources={{
    light: useBaseUrl('/img/models/g-pro-x-superlight-slots.svg'),
    dark: useBaseUrl('/img/models/g-pro-x-superlight-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the G Pro X Superlight

The Superlight is a minimalist five-button mouse. Via LinguaX's Universal HID engine, you get:

- **`S1` / `S2` (side buttons)** — the two thumb-side buttons (default Back / Forward). Click-based mapping to built-in macOS actions, Apple Shortcuts, or keyboard shortcuts, globally or per app.
- **`M` (wheel click)** — the middle button, also available for click-based mapping.
- **Smooth Scrolling & Pointer Speed** — tune global smooth scrolling (`Min Step`, `Speed Gain`, `Duration`), independent vertical/horizontal scroll reversal, and per-device **Pointer Speed** in **Mouse → Pointer & Scroll**.
- **Left / Right click** — handled natively by macOS.

The original Superlight has no extra top DPI button (only the power switch underneath), and onboard sensor DPI/polling settings stay stored in the mouse's own firmware.

For the full slot vocabulary see [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping).

## Why remap a gaming mouse on Mac with LinguaX

- **Better everyday desk ergonomics.** Leaving two thumb buttons on Back / Forward wastes prime real estate when they can trigger dictation toggle, Space switching, or app-specific shortcuts.
- **Lightweight native footprint.** G HUB bundles a large cross-platform runtime and background agents. If you only need clean macOS scrolling and desk-work button mapping, LinguaX is ~10 MB native with no account required, no behavioral telemetry, optional **iCloud (CloudKit)** sync across Macs, and manual **Import / Export** for mouse mappings.
- **Clean gaming handoff.** Keep your mouse's onboard DPI and polling rate untouched, disable Smooth Scrolling per game in **Mouse → APP SCOPE**, or click the top-right **Pause** switch when launching a game.
- **Works across all your mice.** If you also use an MX Master or another brand on macOS, LinguaX manages all of them in one **Mouse** workspace.

For a broader mouse-tool comparison: [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix).

## Three ready-to-copy setups

### 1. Tap-to-toggle voice dictation on `S2`

On the Universal HID engine, click-based mapping is clean and reliable (note that a standard **Keyboard Shortcut** sends a momentary shortcut rather than holding a key continuously):

- Configure a toggle shortcut in your voice app (such as macOS Dictation, Typeless, Wispr Flow, or superwhisper)
- Assign `S2 · Click` → **Keyboard Shortcut** → that toggle shortcut (tap once to start speaking, tap again to stop)

Details on voice-typing workflows: [Push-to-Talk Voice Typing on Mac with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. One-click macOS Space switching or Mission Control

LinguaX includes built-in macOS Space and window actions that work directly on click — no third-party macro tools needed:

- `S1 · Click` → **Switch Space Left** and `S2 · Click` → **Switch Space Right** (if you want rapid desktop switching)
- Or keep `S1`/`S2` for Back / Forward and bind `M · Click` → **Mission Control**

### 3. App-scoped click triggers (`Mouse → APP SCOPE`)

Per-app overrides work on the Universal HID engine — same button click, different action based on the frontmost app's bundle ID:

- **Global:** `S2 · Click` → Forward; `M · Click` → area screenshot (`⌘ ⇧ 4`)
- **In Zoom / Discord:** `S2 · Click` → Mute toggle shortcut (`⌘ ⇧ A` in Zoom)
- **In your browser:** `S2 · Click` → Reopen closed tab (`⌘ ⇧ T`)
- **In VS Code / Xcode:** `S2 · Click` → **Developer → Copy File Path**

Configuration reference: [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Setup in three minutes

1. **Install LinguaX** from [Installation](/docs/getting-started/installation).
2. **Connect the Superlight.** Plug in the **LIGHTSPEED USB receiver** or connect via the **wired micro-USB cable** (the original Superlight does not have Bluetooth). Need to pair a Logitech receiver without G HUB? Check our [in-browser pairing tool](/tools/pair-logitech-receiver).
3. **Open Mouse in the left sidebar.** LinguaX detects the Superlight via Universal HID; assign click-based actions to `S1`, `S2`, and `M`, and tune Smooth Scrolling or Pointer Speed in **Pointer & Scroll**.
4. **Add an App Scope rule.** Start with a browser or Zoom override on `S2` to feel the difference immediately.

The [First Run](/docs/getting-started/first-run) guide covers macOS Accessibility and Input Monitoring permission prompts.

## G HUB vs LinguaX on macOS

| | G HUB | LinguaX |
|---|---|---|
| App size | Hundreds of MB + background agents | ~10 MB native |
| Account | Prompted for cloud features | None required |
| Smooth scrolling (macOS) | No | Yes (`Min Step` / `Speed Gain` / `Duration`) |
| Click-based side-button mapping | Yes | Yes (Universal HID) |
| Per-app overrides | Profile switching | Automatic by bundle ID (**APP SCOPE**) |
| Onboard DPI / polling firmware | Configured via G HUB | Left untouched by LinguaX |
| Non-Logitech mice | Not supported | Any USB or Bluetooth mouse |

If you rely on G HUB for game-specific onboard macros or polling-rate changes, set those once in onboard memory and quit G HUB. For everyday macOS scrolling and per-app side-button shortcuts, LinguaX handles the desktop side with far less overhead.

## Compatibility notes

- **Connection modes** — **LIGHTSPEED USB receiver** and **wired micro-USB** only. The original G Pro X Superlight does **not** include Bluetooth.
- **Smooth scrolling & Pointer Speed** — fully supported via Universal HID; disable Smooth Scrolling per game via **APP SCOPE** if desired.
- **Battery reading** — not available on the original Superlight in LinguaX (requires BLE Battery Service or HID++ model recognition).
- **Sleep / wake** — pointer wakes normally; click-based mappings re-apply automatically after wake.
- **Sync & backup** — sync settings across Macs via optional **iCloud (CloudKit)** sync or back up mouse mappings via **Import / Export**.

## Frequently asked questions

### Does the G Pro X Superlight work on Mac without G HUB?

Yes. macOS recognises the original G Pro X Superlight as a standard HID mouse over its LIGHTSPEED USB receiver or wired micro-USB cable (note: the original Superlight does not have Bluetooth). LinguaX adds smooth scrolling, per-device Pointer Speed, click-based side-button and wheel-click mapping, and per-app overrides — no G HUB and no Logitech account required.

### Can I turn a gaming mouse into a productivity mouse?

Yes — through LinguaX's Universal HID engine, the Superlight gets smooth scrolling, per-device Pointer Speed, click-based mapping on both side buttons (`S1` / `S2`) and wheel click (`M`), and automatic per-app overrides by bundle ID — enough for tap-to-toggle dictation, screenshots, Space switching, or app-specific shortcuts.

### Does LinguaX support the LIGHTSPEED receiver?

Yes. LinguaX reads the Superlight over its LIGHTSPEED USB receiver or wired USB via Universal HID (the original Superlight does not include Bluetooth). Our [in-browser pairing tool](/tools/pair-logitech-receiver) also supports Logitech receiver pairing without G HUB.

### Will LinguaX affect gaming performance?

No. LinguaX handles smooth scrolling and side-button events at the OS level, and you can toggle Smooth Scrolling off per app or pause LinguaX globally with the top-right **Pause** switch whenever you launch a game. Your mouse's onboard DPI and polling rate remain untouched.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and remap your Superlight free for 30 days.

## Related docs

- [G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) — updated generation with USB-C and HERO 2 sensor; same Universal HID button layout.
- [MX Master 4](/docs/mouse-plus/models/mx-master-4) & [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — desktop mice on the 23-model HID++ recognition list if you want full multi-gesture slots and Modifier Hold.
- **Comparing mouse tools on Mac?** [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix).
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
