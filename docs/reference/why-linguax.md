---
title: Why I Built LinguaX
sidebar_label: Why I built LinguaX
description: "The story behind LinguaX — why an indie Mac developer replaced four bloated utilities with one ~10 MB native app for mouse, keyboard, input sources, and AIx."
image: /img/linguax-mouse.png
keywords:
  - why linguax
  - linguax story
  - indie mac app
  - native mac mouse utility
  - ermulin studio
---

# Why I Built LinguaX

If you have ever plugged a great third-party mouse into a Mac — especially while bouncing between code, Chinese or Japanese chat, and English docs — you probably know the exact annoyance that kicked off LinguaX.

Mac trackpads are wonderful. The moment you plug in a regular mouse, though, scrolling turns choppy, side buttons do nothing, and the vendor wants you to install a half-gigabyte Electron suite with a login screen and background agents just to keep your thumb wheel and DPI working.

## Four small utilities fighting over one Mac

Before LinguaX existed, my own menu bar looked like a tiny traffic jam:

- One heavy vendor suite (or a mix of two mouse tools) just to get smooth scrolling, inverted wheel direction, and side-button gestures.
- Another utility to auto-switch keyboard input sources so I would stop accidentally typing Chinese into a terminal or Vim window — and stop typing English pinyin into a chat box.
- A shortcut helper for quick text snippets and AppleScripts.
- And a browser tab I kept Alt-Tabbing to every time I wanted to polish an email or translate a paragraph.

Individually, none of those problems are huge. Together, they mean four menu bar icons, four background processes, four Accessibility permissions, and a fair chance that at least one of them stops responding after your MacBook wakes up from sleep.

I wanted **one quiet, native Mac app** that handles how you touch your Mac — mouse, keyboard, input sources, and quick text actions — without asking you to babysit it.

## Keeping it native, small, and polite

From day one, I set a few stubborn engineering rules for LinguaX:

- **Stay native and lightweight (~10 MB).** No Electron, no bundled browser engine, no kernel extensions, and no hidden login daemons. When you drag `LinguaX.app` to the Trash, it is actually gone.
- **Respect your battery and sleep cycle.** A mouse helper should never keep your laptop warm in a backpack. When your display goes to sleep, LinguaX pauses Bluetooth HID polling and cleans up cleanly on wake so your buttons and scroll curve just work again.
- **Keep hardware controls without vendor bloat.** If you own an MX Master or a Logitech G mouse, you should be able to tune DPI or SmartShift directly over HID++ without installing a bloated driver suite. And if you plug in any random USB or Bluetooth mouse, core scrolling, pointer speed, and button mapping should still work out of the box.
- **Let you ignore what you don't need.** Every module in the left sidebar — **Mouse**, **Keyboard**, **Input Sources**, and **AIx** — stands on its own. If you only care about smooth scrolling and a push-to-talk side button, you never have to touch the rest.

## Honest about privacy and pricing

I am tired of utility apps that either hide what they send over the network or lock basic everyday tools behind an endless monthly subscription.

- **Plain-English privacy:** Everything core — mouse events, keyboard shortcuts, and input-source rules — runs locally on your Mac with no account and no behavioral telemetry. When something *does* touch the network (app downloads, Sparkle updates, license activation, optional iCloud sync, or **AIx** when you explicitly trigger a text action and approve sending it), we spell it out clearly in [Privacy and Security](/docs/reference/privacy-and-security).
- **Try it for a full month first:** A 3-day trial is barely enough time to tell if a tool fits your muscle memory. LinguaX gives you **30 days with every core feature unlocked**, no credit card, and no account required.
- **$9.9 once for 3 Macs:** If LinguaX earns a permanent spot in your menu bar, you pay **$9.9 once** and cover up to **3 Macs** — no recurring fee.
- **No magic math on AIx:** Cloud LLM calls have real per-request costs, so I will never pretend a $9.9 one-time app license includes unlimited hosted AI. You can either use pay-as-you-go **LinguaX AI** points or plug in **Your API** (your key stays in macOS Keychain) and pay zero LinguaX points.

## Built directly with users

LinguaX is built independently at Ermulin Studio, not behind a tiered support queue. When you email **[hello@linguax.app](mailto:hello@linguax.app)**, you are writing directly to the person who writes the code and reads the logs.

A huge chunk of LinguaX's polish — from specific Logitech receiver quirks and macOS 27.3 permission behavior to subtle scroll-curve defaults — came from users taking two minutes to send a **Diagnostics Center** export or saying, *"Hey, this feels slightly off in my workflow."*

:::tip Help shape LinguaX
If you spot a bug or suggest a feature that makes it into a shipped release, I send over a **1-year license** as a thank-you. Good feedback from real daily users is worth way more than any ad campaign.
:::

Thanks for giving a small independent Mac app a try — and for actually reading the docs.

## Related docs

- [Introduction](/docs/intro)
- [How LinguaX Works](/docs/concepts/how-linguax-works)
- [Privacy and Security](/docs/reference/privacy-and-security)
- [Trial vs Lifetime](/docs/reference/trial-vs-lifetime)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)
- [Changelog](/docs/reference/changelog)
