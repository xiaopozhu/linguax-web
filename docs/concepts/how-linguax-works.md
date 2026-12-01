---
title: How LinguaX Works
description: "Architecture of LinguaX on macOS — four independent native modules (Mouse, Keyboard, Input Sources, AIx), local processing, and optional iCloud sync."
keywords:
  - how linguax works
  - linguax architecture
  - native mac mouse utility
  - linguax modules
---

# How LinguaX Works

LinguaX is a ~10 MB native macOS utility built around **four independent core modules** — **Mouse**, **Keyboard**, **Input Sources**, and **AIx** — managed through a single **General** settings shell.

At the runtime level, each module is decoupled: they share only license validation and app-activation coordination, so you can enable one module or all four without unwanted side effects.

## Runtime architecture

The four core modules share only app coordination and license validation, keeping each input pipeline independent:

```mermaid
flowchart TB
    subgraph LX[LinguaX ~10 MB native macOS app]
        CO[App Coordinator & License Gate]
        subgraph M[Mouse Module]
            SS[Smooth Scroll & Reverse]
            BM[Button, Gesture & Modifier Hold]
            PS[Per-Device Pointer Speed & HID++ DPI]
        end
        subgraph K[Keyboard Module]
            KS[Global Shortcuts & 9 Logitech Consumer Keys]
            AU[AppleScript & Apple Shortcuts]
        end
        subgraph IS[Input Sources Module]
            AR[App Rules & Web Rules]
            DS[Direct Source Shortcuts]
        end
        subgraph AX[AIx Module]
            AC[6 Built-in + Custom Text Actions]
            SV[LinguaX AI or Your API]
        end
        CO --- M
        CO --- K
        CO --- IS
        CO --- AX
    end
    U[USB / BLE / Receiver Input] --> M --> APP[macOS Apps]
    KB[Keyboard Input] --> K --> APP
    CTX[Foreground App / Browser Tab] --> IS --> IME[Active Input Source]
    SEL[Explicit User Selection + Consent] --> AX --> WIN[Floating Result Window]
```

### 1. Mouse
Intercepts third-party mouse events through macOS event taps and direct Logitech HID++ (Bluetooth, Bolt, Unifying, LIGHTSPEED, and wired Logitech G-series):
- **Smooth Scroll & Reverse** apply to mouse wheels only; Apple Trackpad events pass through unmodified, and holding any modifier key (`⌘ ⌥ ⌃ ⇧ Fn`) pauses smoothing.
- **Button, Gesture, and Modifier Hold** mappings run per global baseline or per-app override (`APP SCOPE`).
- **Pointer Speed** (all mice) and **Hardware DPI** (compatible Logitech models) persist per device and re-apply automatically after sleep/wake.

### 2. Keyboard
Monitors global hotkeys and 9 fixed Logitech HID consumer keys to trigger system settings, app launches, media controls, preset text pasting, Apple Shortcuts, and local AppleScript (`NSAppleScript`).

### 3. Input Sources
Listens for foreground application and browser-tab changes, then resolves rules in strict specificity order (**Web Rule > App Rule > Default Source**). App-level switching requires no Accessibility permission; browser domain switching uses Accessibility across Safari, Chrome, Edge, Brave, Opera, and Arc. Direct manual switching is also available via **Input Sources → Shortcuts**.

### 4. AIx
Runs focused writing actions (Polish, Proofread, Simplify, Expand, Translate, Summarize, and custom prompts) on text you explicitly select and submit. Nothing is sent in the background — AIx activates only after you approve text transfer for **LinguaX AI** or **Your API** (with API keys stored in macOS Keychain).

## Why a single native app beats stacking utilities

- **One event-tap owner:** Running separate utilities for scroll reversal, smooth scrolling, and button mapping causes competing hooks, jitter, and post-sleep failures. Consolidating them into one native binary avoids those conflicts.
- **Minimal footprint:** ~10 MB universal binary (Apple Silicon and Intel) with no Electron runtime and no kernel extensions.
- **Sleep/wake resilience:** Bluetooth checks pause while the display sleeps to avoid unwanted wake-ups, and HID++ controls restore cleanly when the Mac wakes.
- **Transparent data boundaries:** Core mouse, keyboard, and input-source logic runs locally on your Mac with no account and no behavioral telemetry. Downloads, updates, and license validation use network services; iCloud (CloudKit) sync is optional; AIx sends submitted text only on explicit action + consent.

## Related docs

- [Rules and Priority](/docs/concepts/rules-and-priority)
- [Mouse Overview](/docs/mouse-plus/overview)
- [Shortcuts & Hotkeys](/docs/concepts/shortcut-and-hotkeys)
- [AIx Text Actions](/docs/aix/overview)
- [Privacy and Security](/docs/reference/privacy-and-security)
