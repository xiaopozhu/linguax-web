---
title: "Disable Mouse Acceleration on Mac"
sidebar_label: Disable mouse acceleration
image: /img/linguax-mouse.png
description: "Turn off mouse acceleration on macOS 14+ (built-in toggle) or macOS 13 (LinearMouse), plus how LinguaX adds per-device Pointer Speed and Logitech DPI."
keywords:
  - disable mouse acceleration Mac
  - turn off mouse acceleration Mac
  - macOS pointer acceleration
  - how to disable mouse acceleration on Mac
  - Mac mouse acceleration off
---

import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'How do I turn off mouse acceleration on Mac?', acceptedAnswer: {'@type': 'Answer', text: 'On macOS 14 (Sonoma) and later, open System Settings → Mouse → Advanced… and turn off Pointer Acceleration. On macOS 13 (Ventura), use LinearMouse or the Terminal command "defaults write -g com.apple.mouse.scaling -1" followed by logging out and back in. Pair with LinguaX if you also want per-device Pointer Speed, Logitech hardware DPI, smooth scrolling, and button mapping.'}},
    {'@type': 'Question', name: 'What is pointer acceleration, exactly?', acceptedAnswer: {'@type': 'Answer', text: 'Pointer acceleration is a speed curve macOS applies to your mouse: moving your hand faster pushes the cursor further for the same physical distance. It helps on small desks, but makes cursor travel non-linear — which frustrates precision editing, design work, and gaming.'}},
    {'@type': 'Question', name: 'Does LinguaX disable mouse acceleration on its own?', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX Pointer Speed slider (0.1–5.0) adjusts macOS low-level tracking response per device — it is not a standalone acceleration-off toggle. Turn off Pointer Acceleration in macOS 14+ System Settings for flat tracking, and use LinguaX for per-device Pointer Speed and Logitech hardware DPI.'}},
    {'@type': 'Question', name: 'Can I keep different speeds for two different mice on Mac?', acceptedAnswer: {'@type': 'Answer', text: 'Yes with LinguaX: each mouse model keeps its own Pointer Speed (and hardware DPI on compatible Logitech mice), applied automatically on connect and wake. Two units of the exact same model share one profile.'}}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
</Head>

# How to Disable Mouse Acceleration on Mac

**Quick answer:** On **macOS 14 (Sonoma) and later**, Apple added a built-in off switch under **System Settings → Mouse → Advanced… → Pointer Acceleration**. On **macOS 13 (Ventura)**, or if you want per-device custom acceleration curves, use the open-source **LinearMouse** (the Terminal `defaults write` trick often resets after reboots). Where macOS still falls short is **per-device speed and hardware DPI** — System Settings forces one shared tracking speed across every mouse. That is where **LinguaX** complements macOS with per-device **Pointer Speed**, native **Logitech hardware DPI**, smooth scrolling, and button mapping in one ~10 MB app.

## What pointer acceleration does (and why people turn it off)

By default, macOS scales cursor travel by **hand speed**, not just hand distance: move the mouse quickly and the cursor travels further than moving the exact same physical distance slowly.

- **Design & precision editing:** Nudging anchor points or pixel selections feels more predictable without a variable speed curve.
- **Gaming:** Most players prefer a consistent 1:1 relationship between hand movement and cursor distance.
- **Switching from Windows/Linux:** macOS's default acceleration curve feels noticeably stronger than Windows' standard pointer curve.

## Option 1: Built-in macOS toggle (macOS 14 Sonoma and later)

If your Mac runs macOS 14 or newer, you do not need any third-party app just to turn off acceleration globally:

1. Open **System Settings → Mouse**.
2. Click **Advanced…** at the bottom right.
3. Toggle **Pointer Acceleration** off.

**Where macOS still falls short:**
- It is **global** — every connected mouse shares the same Tracking Speed slider.
- macOS cannot adjust **hardware DPI** on Logitech mice or recover custom per-mouse profiles after switching between a desk mouse and a travel mouse.

## Option 2: macOS 13 Ventura (Terminal or LinearMouse)

On macOS 13, System Settings does not expose the **Pointer Acceleration** toggle. You have two options:

- **Temporary Terminal test:**
  ```bash
  defaults write -g com.apple.mouse.scaling -1
  ```
  Log out and back in for it to take effect. Note that this is global and frequently resets after macOS updates or device re-enumeration.
- **Per-device open-source tool (LinearMouse):** If your main goal is disabling acceleration per device on macOS 13 or crafting custom linear curves for free, **LinearMouse** does that well. Where it stops: no Logitech HID++ hardware controls (DPI, SmartShift, battery), no directional swipe gestures, and no automatic input-source switching. See [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix).

## Option 3: Pairing with LinguaX for per-device Pointer Speed & DPI

LinguaX is a ~10 MB native macOS utility built for users who want consistent feel across multiple mice without stacking separate tools. Inside **Mouse → Pointer & Scroll → DEVICE**:

- **Per-device Pointer Speed (`0.1`–`5.0`, default `1.0`):** Applies immediately via macOS's low-level tracking path (`HIDMouseAcceleration`) with no restart, and remembers a separate speed for each mouse model. *(Two units of the exact same model share one profile.)*
- **Independent Logitech Hardware DPI:** On compatible Logitech mice (Bluetooth, Bolt, Unifying, LIGHTSPEED, and wired Logitech G-series), a separate **DPI** slider sets the hardware sensor resolution directly over HID++ — completely independent of Pointer Speed — and recovers automatically after sleep/wake.
- **Pairs cleanly with macOS 14+'s native toggle:** Turn off **Pointer Acceleration** in macOS System Settings if you want linear tracking, then use LinguaX to keep each mouse at its own ideal **Pointer Speed** and **DPI** alongside smooth scrolling and button gestures.

### Setup steps

1. *(Optional, macOS 14+)* Turn off **Pointer Acceleration** in **System Settings → Mouse → Advanced…**.
2. Install LinguaX and grant **Accessibility** and **Input Monitoring** in **General → Permissions**.
3. Open **Mouse** in the left sidebar and look at **Pointer & Scroll → DEVICE** on the right.
4. On compatible Logitech mice, set **DPI** first to match your display, then fine-tune **Pointer Speed** live while moving the cursor.
5. Repeat when you connect a second mouse — LinguaX applies each device's saved values automatically whenever it connects.

<ThemedImage
  alt={"LinguaX Mouse workspace showing Pointer & Scroll → DEVICE with per-device Pointer Speed and independent Logitech hardware DPI sliders"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Comparing your options

| | macOS 14+ Built-in | `defaults write` (macOS 13) | LinearMouse | LinguaX |
| --- | --- | --- | --- | --- |
| Disables macOS acceleration curve | Yes (global) | Temporarily (global) | Yes (per-device) | Pairs with macOS 14+ toggle |
| Per-device tracking speed | No (global) | No (global) | Yes | Yes (**Pointer Speed**, `0.1`–`5.0`) |
| Logitech hardware DPI (wireless & wired G) | No | No | No | **Yes (HID++)** |
| Survives reboot & sleep/wake | Yes | Often resets | Yes | Yes (auto-recovery) |
| Smooth scrolling + button/swipe gestures | No | No | Limited | **Yes (all-in-one)** |
| Cost | Built-in | Built-in | Free, open source | 30-day free trial, then $9.9 (3 devices) |

## Frequently asked questions

### How do I turn off mouse acceleration on Mac?

On macOS 14 (Sonoma) and later, open **System Settings → Mouse → Advanced…** and turn off **Pointer Acceleration**. On macOS 13 (Ventura), use **LinearMouse** or `defaults write -g com.apple.mouse.scaling -1`. Pair with LinguaX if you also want per-device Pointer Speed, Logitech hardware DPI, smooth scrolling, and button mapping.

### What is pointer acceleration, exactly?

Pointer acceleration is a speed curve macOS applies to your mouse: moving your hand faster pushes the cursor further for the same physical distance. It helps on small desks, but makes cursor travel non-linear — which frustrates precision editing, design work, and gaming.

### Does LinguaX disable mouse acceleration on its own?

LinguaX's **Pointer Speed** slider (`0.1`–`5.0`) adjusts macOS's low-level tracking response per device — it is not a standalone acceleration-off toggle. Turn off **Pointer Acceleration** in macOS 14+ System Settings for flat tracking, and use LinguaX for per-device Pointer Speed and Logitech hardware DPI.

### Can I keep different speeds for two different mice on Mac?

Yes with LinguaX: each mouse model keeps its own Pointer Speed (and hardware DPI on compatible Logitech mice), applied automatically on connect and wake. Two units of the exact same model share one profile.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and dial in per-device pointer speed and Logitech DPI free for 30 days.

## Related docs

- [Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [Mouse Overview](/docs/mouse-plus/overview)
- [Device Compatibility](/docs/mouse-plus/device-compatibility)
- [Mos vs LinearMouse vs Mac Mouse Fix](/docs/comparisons/mos-vs-linearmouse-vs-mac-mouse-fix)
- [Reverse Mouse Scroll Direction (Mouse Only)](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
