---
title: Device Compatibility
sidebar_label: Overview
description: "How LinguaX recognizes mice on macOS — universal USB/Bluetooth baseline, 23 enhanced models, wireless & wired Logitech HID++ controls, and receiver pairing."
keywords:
  - mac mouse no driver
  - logitech hid++ macos
  - bluetooth mouse battery mac
  - logi options plus alternative mac
  - logitech receiver macos
---

# Device Compatibility

LinguaX works with **any USB or Bluetooth mouse** on macOS — no kernel extension, no vendor driver, and no account required. Plug in or pair a mouse to get smooth scrolling, per-device Pointer Speed, and standard button mapping immediately, while **23 recognized models** unlock model-specific button layouts and hardware controls.

## Three-tier compatibility matrix

| Capability | Logitech HID++ (Wireless & Wired G) | VID:PID Profile (Non-Logitech) | Universal HID (Any Unlisted Mouse) |
| --- | :---: | :---: | :---: |
| Smooth Scrolling & Reverse Vertical/Horizontal | Yes | Yes | Yes |
| Per-device Pointer Speed | Yes | Yes | Yes |
| Standard buttons (`M`, `S1`, `S2`) | Yes | Yes | Yes (click-based) |
| Model diagram & named extra slots (`T`, `SM`, `WL/WR`, `AR`, `G7–G9`) | Yes (model-dependent) | Yes (model-dependent) | Standard slots only |
| Thumb-button (`T`) Long Press | Yes | — | — |
| Hardware **DPI** & **SmartShift** wheel mode | Compatible Logitech models (Bluetooth, Bolt, Unifying, Lightspeed, & wired G-series) | — | — |
| Battery level display | Yes (HID++ & BLE Battery Service) | BLE Battery Service only | BLE Battery Service only (no battery on wired USB) |

## Enhanced recognition for 23 models {#any-mouse-plus-enhanced-recognition-for-23-models}

LinguaX ships a built-in recognition list of **23 models** (synced directly with the interactive **[Mac Mouse Compatibility Database](/tools/mouse-compatibility)**, where you can inspect every model's USB IDs and exact configurable slots):

- **Logitech (19 models):** MX Master, MX Master 2S, MX Master 3, MX Master 3S, MX Master 4; MX Anywhere 2, MX Anywhere 2S, MX Anywhere 3, MX Anywhere 3S; M720 Triathlon, M750, M750 L, M850 L (standard edition), M585 / M590, Lift, POP Mouse; G502 X, G502 HERO, G502 Proteus Spectrum, G305 LIGHTSPEED.
- **Other brands (4 models):** Microsoft Surface Precision, Razer Viper Ultimate, Razer DeathAdder V3, Apple Magic Mouse 2 (recognized and intentionally hidden — see below).

### Model-specific notes worth knowing

- **Logitech M850 L (standard edition, PID `0xB049`):** Four configurable slots — wheel click (`M`), Back (`S1`), Forward (`S2`), and the top DPI/pointer-speed button (`T`). Here `T` represents the top button rather than a thumb-rest button. The Business edition is not in the current recognition list, and remapping the top DPI key is separate from hardware DPI control.
- **G502 X, G502 HERO, and G502 Proteus Spectrum:** Nine configurable slots including named **G7 / G8 / G9** keys. Wired USB G-series models (such as G502 HERO) support button capture, wake recovery, and in-app hardware **DPI** adjustment.
- **G102 LIGHTSYNC:** Not currently in the 23-model recognition list. Basic scrolling, Pointer Speed, and standard buttons work via Universal HID; its onboard DPI key is handled by firmware by default, so direct remapping of that key is not guaranteed.
- **Apple Magic Mouse 2:** Recognized internally so LinguaX can intentionally hide it from the device list — it exposes **0** mappable button slots, and macOS already drives its Multi-Touch surface natively.
- **MX Ergo, G Pro X Superlight, and G Pro X Superlight 2:** Not in the 23-model list, so they run on the **Universal HID** engine (smooth scrolling, Pointer Speed, and click-based side-button mapping without model-specific extra slots). We publish setup guides for them below because many Mac users run them daily.

Models are detected automatically via VID:PID and Logitech HID++ / BLE inspection, with a manual model-binding option if an unrecognized variant matches a known layout.

## Per-model Mac setup guides

Looking for recipes tailored to a specific mouse?

- [MX Master 4](/docs/mouse-plus/models/mx-master-4) — 8 configurable slots including **Actions Ring (`AR`)**
- [MX Master 3S](/docs/mouse-plus/models/mx-master-3s) & [MX Master 3](/docs/mouse-plus/models/mx-master-3) — 7 slots including thumb button (`T`), thumb wheel (`WL/WR`), and MagSpeed (`SM`)
- [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) & [MX Anywhere 3](/docs/mouse-plus/models/mx-anywhere-3) — compact travel layout with MagSpeed (`SM`)
- [Logi Lift](/docs/mouse-plus/models/logitech-lift) — vertical ergonomics with side-button scrolling and top `T` key
- [Logitech G Pro X Superlight](/docs/mouse-plus/models/logitech-g-pro-x-superlight) & [G Pro X Superlight 2](/docs/mouse-plus/models/logitech-g-pro-x-superlight-2) — Universal HID setup without G HUB
- [MX Ergo](/docs/mouse-plus/models/mx-ergo) — trackball setup on Universal HID

## Wireless receivers, Bluetooth, and wired connections

LinguaX works across all Logitech connection paths without installing Logi Options+ or G HUB:

- **Logi Bolt** — modern secure receiver used by MX Master 3S/4, MX Anywhere 3S, and Lift.
- **Logitech Unifying** — classic receiver bundled with M720, M585/M590, and earlier MX models.
- **LIGHTSPEED** — low-latency receiver for G-series mice (enhanced HID++ for G502 X / G305; Universal HID for G Pro X Superlight / Superlight 2).
- **Bluetooth (BLE)** — full HID++ support on compatible Logitech models, with automatic sleep/wake recovery and low-power display-sleep pause.
- **Wired USB** — works out of the box on any wired mouse, including wired Logitech G-series button capture and hardware DPI adjustment.

Need to pair or unpair a Logitech Bolt or Unifying receiver without installing vendor software? Use our **[in-browser Logitech pairing tool](/tools/pair-logitech-receiver)** (Chrome and Edge).

**Not on the 23-model list?** Your mouse still gets smooth scrolling, Pointer Speed, and click-based button mapping via Universal HID. To request a model profile, send your device name and Diagnostics export to [hello@linguax.app](mailto:hello@linguax.app).

## Related docs

- [Mac Mouse Compatibility Database](/tools/mouse-compatibility)
- [Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos)
- [MX Master 3S Mac Setup Without Logi Options+](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options)
