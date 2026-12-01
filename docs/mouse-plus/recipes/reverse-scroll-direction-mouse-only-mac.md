---
title: "Reverse Mouse Scroll on Mac, Keep Trackpad Natural"
sidebar_label: Reverse mouse scroll only
image: /img/linguax-smooth-scroll.jpg
description: "Reverse mouse wheel scroll direction on macOS while keeping Natural Scrolling on the trackpad — independent vertical/horizontal switches plus free alternatives."
keywords:
  - reverse scroll direction mouse only Mac
  - how to reverse mouse scroll direction on Mac
  - invert mouse scroll Mac
  - Mac mouse scroll reverse
  - scroll reverser Mac
  - separate scroll direction trackpad mouse
---

import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'How do I reverse the scroll direction for my mouse only on Mac?', acceptedAnswer: {'@type': 'Answer', text: 'macOS shares a single global "Natural scrolling" switch across both the trackpad and mouse. Leave Natural scrolling on in System Settings for your trackpad, then use a mouse-only utility — LinguaX (Reverse Vertical / Reverse Horizontal under Mouse → Pointer & Scroll) or the free, single-purpose Scroll Reverser.'}},
    {'@type': 'Question', name: 'Can I keep natural scrolling on the trackpad but traditional scrolling on the mouse wheel?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Keep Natural scrolling enabled in macOS System Settings for your trackpad, then enable Reverse Vertical in LinguaX. LinguaX flips mouse scrolling globally while leaving trackpad gestures completely untouched.'}},
    {'@type': 'Question', name: 'Does reversing the mouse wheel also flip horizontal scrolling?', acceptedAnswer: {'@type': 'Answer', text: 'No — LinguaX provides separate Reverse Vertical and Reverse Horizontal switches under GLOBAL SCROLL, so you can flip vertical wheel scrolling, horizontal thumbwheel/wheel-tilt scrolling, or both independently.'}},
    {'@type': 'Question', name: 'Is Scroll Reverser enough, or do I need a paid app?', acceptedAnswer: {'@type': 'Answer', text: 'If flipping mouse scroll direction is the only thing you need, Scroll Reverser is free, open source, and does that one job well. LinguaX makes sense when you also want smooth scrolling, side-button/gesture mapping, per-device Pointer Speed, Logitech hardware DPI, or input-source switching without stacking conflicting utilities.'}},
    {'@type': 'Question', name: 'Why did my mouse scroll direction flip back after sleep or reconnect?', acceptedAnswer: {'@type': 'Answer', text: 'Some utilities lose their scroll hook when macOS wakes or devices re-enumerate. LinguaX automatically refreshes its mouse scroll path on wake and device reconnect so the direction stays consistent.'}}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
</Head>

# Reverse Mouse Scroll Direction on Mac (Keep Trackpad Natural)

**Quick answer:** macOS still ties **Natural scrolling** to one shared system switch — flipping it reverses both your trackpad *and* your mouse together. To keep **Natural scrolling on your trackpad** and **traditional scrolling on your mouse wheel**, leave macOS Natural scrolling **on** and enable **Reverse Vertical** in LinguaX (**Mouse → Pointer & Scroll → GLOBAL SCROLL**). If reversing direction is the *only* thing you need, the free open-source **Scroll Reverser** is also a great pick — see the honest comparison below.

## Why macOS's built-in switch falls short

Most MacBook users prefer two opposite scroll directions:
- **Trackpad:** Natural scrolling (two fingers push content up to read down, like an iPhone).
- **Mouse wheel:** Traditional scrolling (roll the wheel down to move the page down).

Because macOS puts both devices behind one global checkbox in **System Settings**, fixing one breaks the other.

## The LinguaX setup (mouse-only, per-axis)

LinguaX intercepts mouse scroll events while passing Apple Trackpad continuous scroll events straight through unmodified:

- **Two independent global switches:** **Reverse Vertical** and **Reverse Horizontal** live under **Mouse → Pointer & Scroll → GLOBAL SCROLL** — flip just the vertical wheel, just horizontal thumbwheel / wheel-tilt scrolling, or both.
- **Mouse-only scope:** Applies globally to connected mice while leaving your trackpad strictly on macOS's native setting. *(These two switches are global for mice — not per-app.)*
- **Pairs cleanly with Smooth Scroll:** Reverse direction and smooth out stepped wheel ticks in the same single event path.

### Steps

1. In macOS **System Settings → Trackpad → Scroll & Zoom**, leave **Natural scrolling** set the way you like for your trackpad (typically **on**).
2. Install LinguaX and grant **Accessibility** and **Input Monitoring** in **General → Permissions**.
3. Open **Mouse** in the left sidebar and scroll to **Pointer & Scroll → GLOBAL SCROLL** on the right.
4. Toggle **Reverse Vertical** on (and optionally **Reverse Horizontal** for your thumbwheel or tilting wheel).
5. Scroll with your mouse wheel and swipe your trackpad to verify each moves in its own natural direction.

```mermaid
flowchart TD
    TP[Trackpad scroll] --> MS[Passes through untouched —<br/>keeps macOS Natural scrolling]
    W[Mouse wheel / thumbwheel] --> RV{Reverse Vertical /<br/>Reverse Horizontal on?}
    RV -- Yes --> OUT[Selected axis flipped for mice only]
    RV -- No --> MS2[Follows macOS setting]
```

<ThemedImage
  alt={"LinguaX Pointer & Scroll panel showing Smooth Scroll sliders and GLOBAL SCROLL Reverse Vertical and Reverse Horizontal toggles"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## Honest comparison with free alternatives {#free-alternatives}

| | Scroll Reverser | LinearMouse | Mac Mouse Fix | LinguaX |
| --- | --- | --- | --- | --- |
| Reverse mouse only (keep trackpad natural) | Yes | Yes | Yes | **Yes (per-axis)** |
| Separate vertical & horizontal toggles | Yes | Yes | Yes | **Yes** |
| Smooth scrolling | No | Limited | Yes | **Yes (Min Step / Speed Gain / Duration)** |
| Pointer speed / Logitech hardware DPI | No | Pointer speed & accel | Limited | **Per-device Pointer Speed + Logitech HID++ DPI** |
| Side-button & directional swipe mapping | No | Basic | Yes | **Yes (incl. Modifier Hold & per-app)** |
| Input-source auto switching & AIx | No | No | No | **Yes** |
| Price | Free, open source | Free, open source | Paid (one-time) | 30-day free trial, then $9.9 (3 devices) |

Two practical takeaways:
- **If reversing scroll direction is your only need**, install **Scroll Reverser** — it is free, open source, and does that one job cleanly.
- **Avoid stacking multiple mouse utilities.** Running Scroll Reverser + Mos + a button remapper at the same time hooks the same macOS event stream three times, which causes doubled scrolls, stutter, or direction flips after wake. If you want smooth scrolling and button mapping too, use one app — see [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools).

## Frequently asked questions

### How do I reverse the scroll direction for my mouse only on Mac?

Leave **Natural scrolling** enabled in macOS System Settings for your trackpad, then turn on **Reverse Vertical** in LinguaX (**Mouse → Pointer & Scroll → GLOBAL SCROLL**), or use the free **Scroll Reverser**.

### Can I keep natural scrolling on the trackpad but traditional scrolling on the mouse wheel?

Yes. Keep **Natural scrolling** enabled in macOS System Settings for your trackpad, then enable **Reverse Vertical** in LinguaX. LinguaX flips mouse scrolling globally while leaving trackpad gestures completely untouched.

### Does reversing the mouse wheel also flip horizontal scrolling?

No. **Reverse Vertical** and **Reverse Horizontal** are independent switches under **GLOBAL SCROLL**, so you can flip vertical wheel scrolling without touching thumbwheel or wheel-tilt direction (or vice versa).

### Is Scroll Reverser enough, or do I need a paid app?

If flipping mouse scroll direction is the only thing you need, **Scroll Reverser** is free, open source, and does that one job well. LinguaX makes sense when you also want smooth scrolling, side-button/gesture mapping, per-device Pointer Speed, Logitech hardware DPI, or input-source switching without stacking conflicting utilities.

### Why did my mouse scroll direction flip back after sleep or reconnect?

Some utilities drop their scroll hook when macOS wakes or devices re-enumerate. LinguaX refreshes its mouse scroll path automatically on wake and reconnect.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and split mouse and trackpad scroll direction free for 30 days.

## Related docs

- [Smooth Scrolling Fundamentals](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [Fix Choppy Mouse Scrolling on macOS](/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos)
- [Mouse Overview](/docs/mouse-plus/overview)
- [Disable Mouse Acceleration on Mac](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
