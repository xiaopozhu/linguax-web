---
title: Introduction
description: "LinguaX documentation — a ~10 MB native macOS utility for mouse control, keyboard automation, input-source switching, and AIx text actions."
image: /img/linguax-mouse.png
keywords:
  - linguax docs
  - linguax documentation
  - mac mouse utility
  - input source switcher mac
  - linguax aix
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# LinguaX Documentation

LinguaX is a ~10 MB native macOS utility built around four independent capabilities — **Mouse** enhancement, **Keyboard** shortcuts & automation, **Input Sources** auto-switching, and **AIx** text actions — organized in one calm, driverless app.

Each module works on its own. You can use LinguaX purely to tame a third-party mouse, purely to keep keyboard layouts aligned across apps and websites, or combine all four in one lightweight native process. For the runtime design behind the four modules, see [How LinguaX Works](/docs/concepts/how-linguax-works).

## Workspace at a glance

The left sidebar gives direct access to five equal sections (plus a global **Pause** control in the top-right corner):

| Sidebar section | What it covers | Start reading |
| --- | --- | --- |
| **Mouse** | Smooth scrolling, button & gesture mapping, per-app overrides, Pointer Speed, and Logitech hardware DPI / SmartShift | [Mouse Overview](/docs/mouse-plus/overview) |
| **Keyboard** | Global shortcuts, 9 Logitech consumer keys, preset text pasting, AppleScript templates, and Apple Shortcuts | [Shortcuts & Hotkeys](/docs/concepts/shortcut-and-hotkeys) |
| **Input Sources** | Automatic input-source switching by app and browser domain, plus direct switching shortcuts | [Auto Input Switching](/docs/input-source/auto-switch) |
| **AIx** | Translate, polish, proofread, simplify, expand, or summarize selected text with LinguaX AI or Your API | [AIx Text Actions](/docs/aix/overview) |
| **General** | Launch at Login, menu bar visibility, action feedback HUD, Permissions, License, and Diagnostics Center | [First Run](/docs/getting-started/first-run) |

<ThemedImage
  alt={"LinguaX Mouse workspace showing MX Master 3S button slots, gesture mappings, and Pointer & Scroll controls"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Start here

New to LinguaX? Three short guides take you from download to a verified daily setup:

1. [Installation](/docs/getting-started/installation) — Homebrew Cask or drag to Applications in under a minute.
2. [First Run](/docs/getting-started/first-run) — grant macOS permissions (including macOS 27.3 notes) and verify your first rule.
3. [Quick Tour](/docs/getting-started/quick-tour) — walk all five sidebar sections in five minutes.

Want a role-specific blueprint to copy from? See [Setup for Developers](/docs/getting-started/setup-for-developers) or [Setup for Designers](/docs/getting-started/setup-for-designers).

## Core guides by goal

### Configure your mouse

- [Mouse Overview](/docs/mouse-plus/overview) — capabilities, native architecture, and universal vs Logitech HID++ support.
- [Smooth Scrolling](/docs/mouse-plus/fundamentals/smooth-scrolling) — Min Step, Speed Gain, Duration, modifier-key bypass, and independent vertical/horizontal reverse.
- [Button Mapping](/docs/mouse-plus/fundamentals/button-mapping) & [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping) — click, double-click, 0.5s long-press, four-way drag (Release / Threshold / Interval), and Modifier Hold.
- [Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed) — per-device Pointer Speed plus Logitech HID++ DPI and SmartShift.
- [Compatible Models](/docs/mouse-plus/device-compatibility) — universal USB/Bluetooth baseline, 23 enhanced models, and per-model guides.

### Automate keyboard & input sources

- [Shortcuts & Hotkeys](/docs/concepts/shortcut-and-hotkeys) — Media & System, Apps & Content, Automation, and single-key / Logitech consumer-key triggers.
- [AppleScript & Apple Shortcuts](/docs/keyboard/applescript-and-shortcuts) — local AppleScript (3 built-in templates) and Apple Shortcuts integration.
- [Automatic Input Source Switching](/docs/input-source/auto-switch) & [App & Website Rules](/docs/input-source/app-and-website-rules) — priority is always **Web Rule > App Rule > Default Source** (supports Safari, Chrome, Edge, Brave, Opera, and Arc; Firefox does not support domain rules).

<ThemedImage
  alt={"LinguaX Input Sources workspace showing App Rules and global Automatic Switching settings"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

### Voice input & AIx text actions

- [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac) — hold a mouse side button as **Fn (Globe)** or a left/right modifier for macOS Dictation, Typeless, Wispr Flow, or superwhisper.
- [AIx Text Actions](/docs/aix/overview) — six built-in writing actions, custom prompts, Quick Test, and Bring Your Own API (stored in macOS Keychain).

## Why LinguaX

- **Native & lightweight** — ~10 MB native macOS app (Apple Silicon and Intel); no Electron runtime, no kernel extensions, no vendor driver bloat.
- **Clear privacy boundaries** — core mouse, keyboard, and input-source processing runs locally on your Mac with no account and no behavioral telemetry. Downloads, updates, and license validation use the network; iCloud configuration sync is optional; AIx sends text only when you explicitly invoke an action and approve transfer. See [Privacy and Security](/docs/reference/privacy-and-security).
- **Driverless compatibility** — basic mouse features work with any USB or Bluetooth mouse out of the box, with enhanced recognition and HID++ hardware controls for 23 models.
- **Honest pricing** — **30-day full-feature trial**, then a **[$9.9 one-time Lifetime license](/docs/reference/trial-vs-lifetime)** covering **3 devices** (no subscription). Hosted **LinguaX AI** uses points, or connect **Your API** with zero LinguaX points.

:::note A quick note from the author
I built LinguaX because I was tired of running four separate utilities — a heavy vendor mouse suite, a scroll smoother, an input-source switcher, and a browser AI tab — that kept fighting over Accessibility permissions and breaking after sleep. If you are curious about the design choices behind it, read [Why I Built LinguaX](/docs/reference/why-linguax).
:::

## Migrating from another tool?

- [Logi Options+ Alternative](/docs/comparisons/logi-options-plus-alternative-macos) — replace the Electron suite and keep hardware DPI / SmartShift.
- [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix) — compare focused free tools against one unified native app.
- [MX Master 3S: Migrate from Logi Options+](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options) — step-by-step transition guide.

Need help? Check the [General FAQ](/docs/reference/faq-general), [Troubleshooting](/docs/troubleshooting/common-issues), or write to [hello@linguax.app](mailto:hello@linguax.app).
