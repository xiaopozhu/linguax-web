---
id: logitech-g-pro-x-superlight-2
title: "G Pro X Superlight 2 on Mac: Setup & Buttons"
description: "Use G Pro X Superlight 2 on Mac without G HUB — get smooth scrolling, Pointer Speed, click-based side-button mapping, and per-app overrides in LinguaX."
sidebar_label: G Pro X Superlight 2
keywords:
  - g pro x superlight 2 mac
  - g pro x superlight 2 mac setup
  - g pro x superlight 2 button mapping mac
  - g pro x superlight 2 without g hub
  - gaming mouse productivity mac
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
          name: 'Does the G Pro X Superlight 2 work on Mac without G HUB?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. macOS recognises the Superlight 2 as a standard HID mouse over its LIGHTSPEED USB receiver or wired USB-C cable. LinguaX adds smooth scrolling, per-device Pointer Speed, click-based side-button and wheel-click mapping, and per-app overrides — no G HUB and no Logitech account required.' },
        },
        {
          '@type': 'Question',
          name: 'What is new in the Superlight 2 vs the original for Mac users?',
          acceptedAnswer: { '@type': 'Answer', text: 'The Superlight 2 moves from micro-USB to USB-C, drops to 60 g, and upgrades to the HERO 2 sensor and hybrid optical-mechanical switches. The physical button surface is unchanged — two side buttons plus wheel click — so LinguaX Universal HID click mappings transfer 1:1.' },
        },
        {
          '@type': 'Question',
          name: 'What features work on the Superlight 2 in LinguaX today?',
          acceptedAnswer: { '@type': 'Answer', text: 'Because the Superlight 2 runs on LinguaX\'s Universal HID engine (not the 23-model enhanced recognition list), you get smooth scrolling, independent vertical/horizontal scroll reversal, per-device Pointer Speed, click-based mapping on S1, S2, and M, and automatic per-app overrides by bundle ID.' },
        },
        {
          '@type': 'Question',
          name: 'Does LinguaX affect gaming performance on the Superlight 2?',
          acceptedAnswer: { '@type': 'Answer', text: 'No. Your mouse\'s onboard DPI and polling rate remain controlled by firmware, and you can disable Smooth Scrolling per game in Mouse → APP SCOPE or pause LinguaX with the top-right Pause switch.' },
        },
      ],
    })}
  </script>
</Head>

# G Pro X Superlight 2 on Mac — Same Side Buttons, Lightweight Setup

The G Pro X Superlight 2 keeps the same clean five-button layout as the original — two thumb-side buttons plus wheel click — while upgrading to USB-C, a 60-gram shell, and the HERO 2 sensor. On macOS, LinguaX gives you everyday desk polish without running G HUB: smooth scrolling, per-device **Pointer Speed**, **click-based mapping** on `S1`, `S2`, and `M`, and automatic per-app overrides by bundle ID.

:::info Current recognition status
The G Pro X Superlight 2 is **not in LinguaX's 23-model enhanced recognition list**, so it runs on the **Universal HID** engine:
- **Working today:** smooth scrolling (`Min Step` / `Speed Gain` / `Duration` and independent Reverse Vertical / Horizontal), per-device **Pointer Speed**, per-app overrides by bundle ID (**Mouse → APP SCOPE**), and **click-based mapping** on `S1`, `S2`, and `M`.
- **Requires model-specific HID++ recognition:** extra multi-gesture layers and LIGHTSPEED HID++ battery readout.

Track newly added models in the [Changelog](/docs/reference/changelog) or request support via [hello@linguax.app](mailto:hello@linguax.app).
:::

<PairingWidget receiverHint="lightspeed" />

<ThemedImage
  alt={"G Pro X Superlight 2 — LinguaX click-based slot layout showing 3 configurable slots (S1, S2, M) via universal HID engine"}
  sources={{
    light: useBaseUrl('/img/models/g-pro-x-superlight-slots.svg'),
    dark: useBaseUrl('/img/models/g-pro-x-superlight-slots-dark.svg'),
  }}
  width="640"
/>

## What you can actually map on the G Pro X Superlight 2

Through LinguaX's Universal HID engine, you can configure:

- **`S1` / `S2` (side buttons)** — the two thumb-side buttons (default Back / Forward). Click-based mapping to built-in macOS actions, Apple Shortcuts, or keyboard shortcuts, globally or per app.
- **`M` (wheel click)** — the middle button, also available for click-based mapping.
- **Smooth Scrolling & Pointer Speed** — tune global smooth scrolling (`Min Step`, `Speed Gain`, `Duration`), independent vertical/horizontal scroll reversal, and per-device **Pointer Speed** in **Mouse → Pointer & Scroll**.
- **Left / Right click** — handled natively by macOS.

Onboard DPI and polling profiles stay stored in the mouse's firmware and are not altered by LinguaX.

Full slot reference: [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping).

## What changed vs the original Superlight

The button surface is identical to the original; the upgrades are hardware-side:

| | Original Superlight | Superlight 2 |
|---|---|---|
| Connection | LIGHTSPEED USB + micro-USB | LIGHTSPEED USB + USB-C |
| Sensor | HERO 25K | HERO 2 |
| Weight | 63 g | 60 g |
| Button count | 5 (2 side + wheel click + L/R) | 5 (same) |
| LinguaX recognition tier | Universal HID | Universal HID |

For Mac users, the everyday win is **USB-C** — one cable in your bag for charging or wired input. On the software side, the setup mirrors the [G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight): same `S1`, `S2`, and `M` slots, same click-based recipes.

## Three ready-to-copy setups

### 1. Tap-to-toggle voice dictation on `S2`

Because Universal HID provides click-based mapping (and a standard **Keyboard Shortcut** sends a momentary shortcut rather than holding a key continuously), pair `S2` with your voice tool's **toggle** shortcut:

- Configure a toggle shortcut in your voice app (for example macOS Dictation, Typeless, Wispr Flow, or superwhisper)
- Assign `S2 · Click` → **Keyboard Shortcut** → that toggle shortcut (tap once to start dictating, tap again to stop)

More: [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac).

### 2. One-click macOS Space switching or Mission Control

Use LinguaX's built-in macOS navigation actions directly on click — no external macro utilities required:

- `S1 · Click` → **Switch Space Left** and `S2 · Click` → **Switch Space Right**
- Or keep `S1`/`S2` for browsing and bind `M · Click` → **Mission Control**

### 3. App-scoped click triggers (`Mouse → APP SCOPE`)

Per-app overrides work on Universal HID — same click, different action based on the frontmost app's bundle ID:

- **Global:** `S2 · Click` → Forward; `M · Click` → area screenshot (`⌘ ⇧ 4`)
- **In Zoom / Discord:** `S2 · Click` → Mute toggle shortcut (`⌘ ⇧ A` in Zoom)
- **In your browser:** `S2 · Click` → Reopen closed tab (`⌘ ⇧ T`)
- **In VS Code / Xcode:** `S2 · Click` → **Developer → Copy File Path**

Reference: [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides).

## Setup in three minutes

1. **Install LinguaX** from [Installation](/docs/getting-started/installation).
2. **Connect the Superlight 2.** Plug in the LIGHTSPEED USB receiver for wireless desk use, or connect via USB-C for charging and wired input. LinguaX handles both over Universal HID.
3. **Open Mouse in the left sidebar.** Assign click-based actions to `S1`, `S2`, and `M`, and tune Smooth Scrolling or Pointer Speed in **Pointer & Scroll**.
4. **Add an App Scope rule.** Start with a browser or Zoom override on `S2` to turn your gaming mouse into a productive daily driver.

The [First Run](/docs/getting-started/first-run) guide covers macOS Accessibility and Input Monitoring permission prompts.

## G HUB vs LinguaX for the Superlight 2 on Mac

| | G HUB | LinguaX |
|---|---|---|
| App size | Hundreds of MB + background agents | ~10 MB native |
| Account | Prompted for cloud features | None required |
| Smooth scrolling (macOS) | No | Yes (`Min Step` / `Speed Gain` / `Duration`) |
| Click-based side-button mapping | Yes | Yes (Universal HID) |
| Per-app overrides | Profile switching | Automatic by bundle ID (**APP SCOPE**) |
| Onboard DPI / polling firmware | Configured via G HUB | Left untouched by LinguaX |
| Non-Logitech mice | Not supported | Any USB or Bluetooth mouse |

Configure your onboard DPI or polling rate once if needed, then let LinguaX handle smooth scrolling, Pointer Speed, and per-app side-button actions on macOS with a ~10 MB native footprint.

## Compatibility notes

- **LIGHTSPEED USB / USB-C** — LinguaX smooth scrolling, Pointer Speed, and click-based side-button mapping work over both connections.
- **Battery reading** — not exposed via HID++ without model-specific recognition.
- **Onboard sensor settings** — LinguaX does not overwrite onboard DPI or polling rate; disable Smooth Scrolling per game in **Mouse → APP SCOPE** or use the top-right **Pause** switch when gaming.
- **Sleep / wake** — pointer wakes normally; click-based mappings re-apply automatically after wake.
- **Sync & backup** — sync settings across Macs via optional **iCloud (CloudKit)** sync or back up mouse mappings via **Import / Export**.

## Frequently asked questions

### Does the G Pro X Superlight 2 work on Mac without G HUB?

Yes. macOS recognises the Superlight 2 as a standard HID mouse over its LIGHTSPEED USB receiver or wired USB-C cable. LinguaX adds smooth scrolling, per-device Pointer Speed, click-based side-button and wheel-click mapping, and per-app overrides — no G HUB and no Logitech account required.

### What is new in the Superlight 2 vs the original for Mac users?

The Superlight 2 moves from micro-USB to USB-C, drops to 60 g, and upgrades to the HERO 2 sensor and hybrid optical-mechanical switches. The physical button surface is unchanged — two side buttons plus wheel click — so LinguaX Universal HID click mappings transfer 1:1.

### What features work on the Superlight 2 in LinguaX today?

Because the Superlight 2 runs on LinguaX's Universal HID engine (not the 23-model enhanced recognition list), you get smooth scrolling, independent vertical/horizontal scroll reversal, per-device Pointer Speed, click-based mapping on `S1`, `S2`, and `M`, and automatic per-app overrides by bundle ID.

### Does LinguaX affect gaming performance on the Superlight 2?

No. Your mouse's onboard DPI and polling rate remain controlled by firmware, and you can disable Smooth Scrolling per game in **Mouse → APP SCOPE** or pause LinguaX with the top-right **Pause** switch.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and remap your Superlight 2 free for 30 days.

## Related docs

- [G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) — original generation with micro-USB and the same five-button Universal HID layout.
- [MX Master 4](/docs/mouse-plus/models/mx-master-4) & [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) — desktop Logitech mice on the 23-model HID++ recognition list with full multi-gesture slots and Modifier Hold.
- **Comparing mouse tools on Mac?** [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix).
- **More side-button ideas?** [How to Map Mouse Side Buttons on macOS](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos) — per-app override patterns across mice (note: Superlight 2 uses click-based Universal HID mapping today).
- All models: [Compatible Mouse Models overview](/docs/mouse-plus/device-compatibility).
