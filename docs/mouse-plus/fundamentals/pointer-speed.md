---
title: Pointer Speed & Hardware DPI
description: "Configure per-device Pointer Speed on any mouse plus independent Logitech HID++ hardware DPI and SmartShift wheel mode directly in LinguaX."
image: /img/linguax-mouse.png
keywords:
  - mouse pointer speed mac
  - logitech hardware dpi mac
  - per device mouse speed mac
  - logitech smartshift mac without options
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Pointer Speed & Hardware DPI

macOS gives you one shared tracking slider for every mouse you plug in. LinguaX's **Mouse → Pointer & Scroll → DEVICE** section separates **software Pointer Speed** (available on any mouse, saved per device) from **hardware DPI** and **SmartShift** (available directly over HID++ on compatible Logitech mice — no Logi Options+ or G HUB required).

<ThemedImage
  alt={"LinguaX Mouse workspace showing Pointer & Scroll → DEVICE with separate Pointer Speed and hardware DPI sliders for MX Master 3S"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Pointer Speed vs Hardware DPI vs macOS settings

These three controls operate at different layers — knowing the difference prevents conflicting adjustments:

| Control | Where it lives | Scope | What it actually changes |
| --- | --- | --- | --- |
| **Pointer Speed** | LinguaX **Mouse → Pointer & Scroll → DEVICE** (`0.1` – `5.0`, default `1.0`) | **Per device** (any USB / Bluetooth mouse) | Writes macOS's low-level `HIDMouseAcceleration` tracking response immediately without restart |
| **Hardware DPI** | LinguaX **Mouse → Pointer & Scroll → DEVICE** (shown on compatible Logitech mice) | **Per device** (Logitech HID++: Bluetooth, Bolt, Unifying, Lightspeed, & wired G-series) | Changes the mouse sensor's native dots-per-inch resolution directly on the mouse hardware |
| **macOS Pointer Acceleration** | macOS **System Settings → Mouse → Advanced…** (macOS 14 Sonoma and later) | Global macOS setting | Toggles macOS's native cursor acceleration curve on or off |

:::important Pointer Speed is not an acceleration-off toggle
**Pointer Speed** adjusts tracking response across a wider range than macOS's Tracking Speed slider, but it does **not** disable macOS's pointer acceleration curve on its own. If you want linear 1:1 tracking, read [Disable Mouse Acceleration on Mac](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac).
:::

## Per-device Pointer Speed

Every mouse keeps its own **Pointer Speed** value automatically:

- A fast desk mouse and a slower travel mouse remember their own settings — LinguaX applies the saved value the moment a mouse connects, with no manual profile switching.
- Changes apply live as you drag the slider, with no app restart.
- **Identical models note:** Two units of the exact same mouse model (identical USB/BLE VID:PID) share one device profile.

```mermaid
flowchart TD
    C[Mouse connects or wakes] --> E{Saved profile for<br/>this device?}
    E -- Yes --> A[Apply saved Pointer Speed<br/>+ restore Logitech hardware DPI if supported]
    E -- No --> D[Apply default Pointer Speed 1.0<br/>& keep device's current DPI]
    A --> W[Ready — live without restart]
    D --> W
```

## Logitech hardware DPI (wireless and wired G-series)

On compatible Logitech mice, an independent **DPI** slider appears right below **Pointer Speed** in **Pointer & Scroll → DEVICE**:

- **Connection support:** Works over **Bluetooth**, **Bolt / Unifying / LIGHTSPEED** receivers, and **wired USB Logitech G-series** mice (such as G502 HERO).
- **Sleep/wake recovery:** Your saved DPI is automatically re-applied after macOS wakes from sleep, Easy-Switch channel switches, or receiver reconnects.
- **Reset to hardware default:** Clicking **Reset Defaults** under **ACTIONS** restores compatible Logitech mice to the hardware default DPI reported by the device.

### Tuning tip: combine Hardware DPI and Pointer Speed cleanly

1. If your mouse supports hardware **DPI**, set **DPI first** to match your monitor setup (for example, `1,000`–`1,600` DPI on a 27" 4K/5K display, or `800`–`1,200` DPI on a MacBook screen).
2. Leave **Pointer Speed** at `1.0` initially, then nudge it slightly up or down only for fine feel adjustments.

## Logitech SmartShift (Toggle Scroll Wheel Mode)

For compatible Logitech mice with an electromagnetic MagSpeed / SmartShift wheel (such as MX Master 3 / 3S / 4 and MX Anywhere 3 / 3S), LinguaX lets you switch between **ratchet** (notched) and **free-spin** modes directly without Logi Options+:

1. Open **Mouse** and click the button you want to use (typically the `SM` Scroll Mode slot behind the wheel, or any side button).
2. Choose the gesture (for example `Click`) and select **Toggle Scroll Wheel Mode** from the Action menu.

## Related docs

- [Disable Mouse Acceleration on Mac](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)
- [Smooth Scrolling](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [Device Compatibility](/docs/mouse-plus/device-compatibility)
- [Mouse Issues Troubleshooting](/docs/troubleshooting/mouse-issues)
