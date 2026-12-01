---
title: Introduction
description: "LinguaX documentation — a ~10MB native macOS utility for mouse enhancement and automatic input-source switching. No drivers, no account, no telemetry."
keywords:
  - linguax docs
  - linguax documentation
  - mac mouse utility
  - input source switcher mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

LinguaX is a ~10 MB native macOS utility with two independent core modules: **Mouse+** makes third-party mice feel native — smooth scrolling, button and gesture mapping, per-app behavior — and **Input Source automation** keeps your keyboard language aligned with the app or website in front of you. Basic mouse enhancement works with any USB or Bluetooth mouse; special-button support depends on the model. No drivers, account, or behavioral telemetry are required.

<ThemedImage
  alt={"LinguaX two-module architecture: Mouse+ enhancement and Input Source automation, independent of each other"}
  sources={{
    light: useBaseUrl('/img/linguax-two-modules.svg'),
    dark: useBaseUrl('/img/linguax-two-modules-dark.svg'),
  }}
  width="720"
/>

## Start here

New to LinguaX? Three short pages get you from download to a working setup:

1. [Installation](/docs/getting-started/installation) — drag to Applications, done in under a minute.
2. [First run](/docs/getting-started/first-run) — permissions and your first mapping.
3. [Quick tour](/docs/getting-started/quick-tour) — validate everything in five minutes.

Setting up for a specific role? See [Setup for developers](/docs/getting-started/setup-for-developers) or [Setup for designers](/docs/getting-started/setup-for-designers).

## Configure your mouse

Turn a basic mouse into a precise, configurable tool:

- [Mouse+ overview](/docs/mouse-plus/overview) — what the module does and why it's native.
- [Smooth scrolling](/docs/mouse-plus/fundamentals/smooth-scrolling) — tunable Min Step, Speed Gain, and Duration.
- [Button mapping](/docs/mouse-plus/fundamentals/button-mapping) and [gesture mapping](/docs/mouse-plus/fundamentals/gesture-mapping) — click, double-click, long-press, and directional swipe per button.
- [Compatible models](/docs/mouse-plus/device-compatibility) — per-model guides for MX Master, MX Anywhere, G Pro X Superlight, Lift, MX Ergo, and more.

## Automate input switching

For multilingual and multi-app work, the input source follows your context automatically:

- [Automatic input source switching](/docs/input-source/auto-switch) — how it works and what triggers it.
- [App & website rules](/docs/input-source/app-and-website-rules) — the two rule types and their priority.
- [Multilingual workflow](/docs/input-source/multilingual-workflow) — a stable bilingual setup pattern.

Priority is always **website domain rule > app rule > global default**. Domain rules work in Safari, Chrome, Edge, Brave, and Opera (not Firefox).

## Set up push-to-talk

A mouse side button can hold the Fn (Globe) key — a physical push-to-talk switch for voice typing:

- [Push-to-talk voice typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac) — the core setup.
- [Best push-to-talk apps for Mac](/docs/push-to-talk/best-push-to-talk-app-mac) — pick a voice tool.
- [Wispr Flow & superwhisper hotkeys](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac) — app-specific configuration.

## Why LinguaX

- **Lightweight** — ~10 MB, fully native macOS app; no Electron, no background bloat.
- **Private** — core mouse and input-source processing runs locally. AIx sends submitted text only when you invoke an AI action and consent; downloads, updates, and license validation use the network. Configuration can sync through your own iCloud when enabled.
- **Driverless** — drag to Applications and it works with any USB or Bluetooth mouse.
- **Honest pricing** — [$9.9 one-time Lifetime purchase](/docs/reference/trial-vs-lifetime) covering 3 devices, with a 30-day free trial. No subscription.

## Coming from another tool?

- [Logi Options+ alternative](/docs/comparisons/logi-options-plus-alternative-macos) — replace the Electron suite.
- [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix) — how the free tools compare.
- [MX Master 3S: migrate from Logi Options+](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) — step-by-step migration.

## Product preview

<ThemedImage
  alt={"LinguaX Pointer & Scroll panel with Pointer Speed, hardware DPI, and scroll direction controls"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="720"
/>

<ThemedImage
  alt={"LinguaX input-source app rules"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="420"
/>

More screenshots throughout the per-feature pages. Questions? Start with the [general FAQ](/docs/reference/faq-general) or [troubleshooting](/docs/troubleshooting/common-issues).
