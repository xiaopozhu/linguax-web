---
title: General FAQ
description: "LinguaX FAQ — mouse compatibility, keyboard automation, input-source switching, AIx text actions, privacy boundaries, 30-day trial, and $9.9 Lifetime."
keywords:
  - linguax faq
  - linguax questions
  - linguax help
  - linguax pricing faq
---

# General FAQ

## What is LinguaX?

LinguaX is a ~10 MB native macOS utility built around four independent capabilities in one app:

- **Mouse** — smooth scrolling, side-button and directional-drag gesture mapping, Modifier Hold (push-to-talk), per-app overrides, per-device Pointer Speed, and native Logitech HID++ hardware DPI / SmartShift controls.
- **Keyboard** — global shortcuts, 9 Logitech HID consumer keys, preset text pasting, local AppleScript (3 built-in templates), and Apple Shortcuts.
- **Input Sources** — automatic input-source switching by app and website domain, plus direct layout-jump shortcuts.
- **AIx** — focused text actions (Polish, Proofread, Simplify, Expand, Translate, Summarize, and custom prompts) on selected text using **LinguaX AI** or **Your API**.

All four modules are decoupled under the hood: you can use just one or combine all four without side effects.

## Does LinguaX work with any mouse?

Basic features — smooth scrolling, independent vertical/horizontal scroll reversal, per-device Pointer Speed, and click-based button mapping — work with **any USB or Bluetooth mouse** without installing a driver. On top of that, LinguaX ships enhanced recognition and model-specific button layouts for **23 models** (primarily Logitech MX Master, MX Anywhere, M720, M750, M850 L, Lift, POP, G502, and G305). See [Device Compatibility](/docs/mouse-plus/device-compatibility) or browse the [Mac Mouse Compatibility Database](/tools/mouse-compatibility).

## Does LinguaX require an account or cloud processing?

No account and no behavioral telemetry are required. Core mouse, keyboard, and input-source processing runs **locally on your Mac**. Downloads, Sparkle updates, and license validation use the network; **iCloud (CloudKit)** configuration sync is optional; **AIx** sends text only when you explicitly invoke an AI action and have approved text transfer for your selected service. See [Privacy and Security](/docs/reference/privacy-and-security).

## How much does LinguaX cost? Is it a subscription?

LinguaX is **not a subscription**:

- **Free trial:** **30 days** with full core features unlocked and no payment or account required.
- **Lifetime license:** **$9.9 one-time purchase** covering **up to 3 Macs** permanently. See [Pricing](/pricing) for the current amount and [Trial vs Lifetime](/docs/reference/trial-vs-lifetime).
- **AIx usage note:** AIx requires an active LinguaX license. Hosted **LinguaX AI** uses points (separate from the $9.9 one-time app license), or you can switch to **Your API** to connect your own OpenAI-compatible endpoint with zero LinguaX points.

## How many devices does one license cover?

One Lifetime license activates on **up to 3 Macs** at the same time. If you replace a Mac, deactivate it in **General → About & License** to free the slot immediately — see [License Activation](/docs/reference/license-activation).

## Why is a mouse button or gesture not working?

The three most common causes are:
1. Missing **Accessibility** (or **System & App Protection Override → Override System Protections** on macOS 27.3+) or **Input Monitoring** permission in **General → Permissions**.
2. Another mouse utility (Logi Options+, Mac Mouse Fix, BetterMouse, Mos, LinearMouse) intercepting the same event stream — see [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools).
3. A model-specific button or gesture limit (for example, `WL/WR` supports Click only, and Thumb long-press requires Logitech HID++).

See [Mouse Issues](/docs/troubleshooting/mouse-issues) for symptom-by-symptom fixes.

## Why is a website input-source rule not triggering?

Check these four items:
- **Browser support:** Web Rules work in **Safari, Chrome, Edge, Brave, Opera, and Arc**. **Firefox is not supported** for domain rules.
- **Permission:** App Rules work without Accessibility, but Web Rules require **Accessibility** (or **System & App Protection Override → Override System Protections** on macOS 27.3+).
- **Domain format:** Enter just the domain (e.g. `google.com`) without `https://` or paths.
- **Priority:** An exact-host Web Rule overrides a parent-domain Web Rule, which overrides an App Rule, which overrides Default Source.

See [App & Website Rules](/docs/input-source/app-and-website-rules) and [Permissions on macOS](/docs/troubleshooting/permissions-on-macos).

## How do I contact support or report a bug?

Email **[hello@linguax.app](mailto:hello@linguax.app)**. For faster help, attach a bundle exported from **General → Support → Diagnostics Center** — see [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics).
