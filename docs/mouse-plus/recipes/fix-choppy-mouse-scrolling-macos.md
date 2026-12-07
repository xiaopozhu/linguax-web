---
title: Smooth Mouse Scrolling Setup & Tuning on Mac
sidebar_label: Fix choppy scrolling
description: "Fix stepped, jittery third-party mouse scrolling on macOS with LinguaX — tune Min Step, Speed Gain, and Duration, plus per-app toggles and modifier pause."
image: /img/linguax-smooth-scroll.jpg
keywords:
  - fix choppy mouse scrolling on mac
  - macos smooth scrolling third-party mouse
  - jittery mouse scroll mac solution
  - logitech mouse scrolling stutter mac
  - smooth scrolling mac non-apple mouse
---

import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to fix choppy mouse scrolling on macOS',
  description: 'Enable smooth scrolling for any third-party wheel mouse on macOS with LinguaX and tune Min Step, Speed Gain, and Duration one slider at a time.',
  totalTime: 'PT5M',
  step: [
    {'@type': 'HowToStep', name: 'Install LinguaX and grant permissions', text: 'Install LinguaX (~10 MB native Mac app) and grant Accessibility and Input Monitoring in General → Permissions.'},
    {'@type': 'HowToStep', name: 'Enable Smooth Scroll in Mouse → Pointer & Scroll', text: 'Open the Mouse workspace and toggle SMOOTH SCROLL → Enabled on before touching any slider.'},
    {'@type': 'HowToStep', name: 'Test across browser, editor, and PDF viewer', text: 'Scroll in your browser, code editor, and a PDF or document viewer for a couple of minutes to feel the defaults (33.6 / 2.70 / 4.35).'},
    {'@type': 'HowToStep', name: 'Tune one slider at a time or add per-app overrides', text: 'Adjust Min Step, then Speed Gain, then Duration one at a time. If one app (like a code editor) feels better raw, toggle Smooth Scroll off for that app in APP SCOPE.'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Fix Choppy Mouse Scrolling on Mac

If a third-party mouse feels jumpy or stepped on macOS, it is not your mouse hardware failing — macOS treats standard wheel ticks as discrete line jumps rather than continuous motion, reserving pixel-smooth inertia for Apple's Trackpad and Magic Mouse.

LinguaX intercepts mouse-wheel events locally and replays them along a tunable damped curve — leaving your MacBook Trackpad untouched and pausing automatically whenever you hold a modifier key (`⌘`, `⌥`, `⌃`, `⇧`, or `Fn`) for zoom.

## Step-by-step setup

1. Install LinguaX and grant **Accessibility** and **Input Monitoring** under **General → Permissions** (see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3) if you are on macOS 27.3+).
2. Open **Mouse** in the left sidebar and look at **Pointer & Scroll → SMOOTH SCROLL** on the right.
3. Toggle **Enabled** on and test the default values (**Min Step `33.6`**, **Speed Gain `2.70`**, **Duration `4.35`**) in your browser and editor before making adjustments.
4. Tune **one slider at a time** — test each change for 2–3 minutes so you know exactly what improved. Click **Reset Defaults** anytime to start over.

<ThemedImage
  alt={"LinguaX Pointer & Scroll panel showing Smooth Scroll Enabled toggle, Min Step, Speed Gain, Duration sliders, and Reverse Vertical / Reverse Horizontal"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## Starting presets by scroll wheel type

| Mouse wheel type | Min Step | Speed Gain | Duration | Why this works |
| --- | :---: | :---: | :---: | --- |
| **Standard notched office / gaming wheel** | `33.6` (default) | `2.70` | `4.35` | Turns coarse detents into a balanced, trackpad-like glide |
| **Logitech MagSpeed in ratchet mode** | `28.0` – `35.0` | `2.4` – `2.8` | `3.5` – `4.2` | Keeps crisp control on light notches without overshooting |
| **Code-heavy workflow (less coasting)** | `24.0` – `30.0` | `2.0` – `2.4` | `2.5` – `3.2` | Stops quickly at the exact line you want |

:::tip Per-app Smooth Scroll override
Need crisp line-by-line scrolling in one specific app (such as Xcode, VS Code, or a remote desktop client)? Select that app in **Mouse → APP SCOPE** and toggle **Smooth Scroll** off for that app only. The three sliders stay global; the on/off switch is per-app.
:::

## Horizontal scrolling and zoom

- **Modifier-key zoom stays crisp:** Hold `⌘`, `⌥`, `⌃`, `⇧`, or `Fn` while scrolling and LinguaX temporarily passes raw ticks straight through.
- **Horizontal scroll:** Compatible Logitech thumbwheels and tilting wheels get smooth horizontal scrolling too (and holding an unmapped tilting wheel continues scrolling smoothly).

## If scrolling still feels off

Follow this diagnostic path to isolate conflicts, per-app overrides, or aggressive slider tuning:

```mermaid
flowchart TD
    S([Still choppy after enabling Smooth Scroll?]) --> Q1{Another mouse utility running?<br/>Mos / LinearMouse / MMF / BetterMouse / Options+}
    Q1 -- Yes --> QT[Quit the other tool or revoke its<br/>Input Monitoring — keep one scroll engine]
    Q1 -- No --> Q2{Feels off in one specific app?}
    Q2 -- Yes --> OV[Select that app in APP SCOPE<br/>and toggle Smooth Scroll off]
    Q2 -- No --> Q3{Sliders pushed too far?}
    Q3 -- Yes --> RE[Click Reset Defaults<br/>33.6 / 2.70 / 4.35, tune one at a time]
    Q3 -- No --> LG[Open General → Support →<br/>Diagnostics Center & export logs]
```

Want to inspect raw vs smoothed wheel behavior in real time? Try the browser-based [Mouse Scroll Test](/tools/mouse-scroll-test).

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and fix choppy mouse scrolling free for 30 days.

## Related docs

- [Smooth Scrolling Fundamentals](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [Reverse Mouse Scroll Direction (Mouse Only)](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
- [Mouse Scroll Test Tool](/tools/mouse-scroll-test)
