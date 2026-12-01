---
title: "MX Master 3S on Mac: Migrate from Logi Options+"
sidebar_label: MX Master 3S without Options+
description: "Uninstall Logi Options+ and switch your MX Master 3S to LinguaX on macOS — mapping equivalence, clean removal, migration pitfalls, and post-move recipes."
image: /img/linguax-mouse.png
keywords:
  - uninstall logi options plus mac
  - migrate from logi options plus mac
  - logi options plus alternative mac
  - remove logi options plus mac
  - logitech options plus vs linguax
  - mx master 3s options plus replacement
---

# MX Master 3S on Mac: Migrate from Logi Options+ to LinguaX

If you already have Logi Options+ installed for your MX Master 3S — and you're tired of the Electron footprint, the sign-in prompts, or the background agents — this guide walks you through moving cleanly to LinguaX. You'll keep every mapping that mattered, drop the parts that never worked well on macOS, and end up with a ~10 MB native tool that recovers reliably across sleep/wake.

:::tip Just bought a new MX Master 3S?
If you never installed Options+ and want the full setup from scratch, skip this page and read the [MX Master 3S on Mac complete guide](/docs/mouse-plus/models/mx-master-3s) instead — it covers every button, three ready-to-copy recipes, and an in-browser Bolt pairing helper.
:::

:::tip Not ready to uninstall Options+ yet?
LinguaX handles hardware DPI and SmartShift natively on supported Logitech models, so you do not need Options+ for mouse tuning. If you want to keep Options+ for **Logitech Flow**, Logitech keyboard backlighting, or vendor firmware updates while letting LinguaX own your mouse, revoke Options+'s Input Monitoring permission instead of uninstalling — see [Resolve mouse-utility conflicts on macOS](/docs/troubleshooting/conflicts-with-other-tools#mouse-utility-conflict).
:::

## Why migrate off Logi Options+

The MX Master 3S is great hardware, though on macOS many users switch to a lighter native utility for a few practical reasons:

- **Electron overhead.** Options+ ships as an Electron app plus background daemons — hundreds of megabytes on disk and persistent background processes.
- **Account prompts.** Options+ regularly encourages signing into a Logitech account for cloud backup and bundled extras.
- **Sleep/wake friction.** Some setups need a Bolt receiver replug or Bluetooth toggle after resume before button mappings respond again.
- **Different gesture and scrolling model.** Options+ does not include a damped smooth-scrolling curve or a dedicated hold-to-talk Modifier Hold gesture.
- **Background updaters.** Options+ installs persistent launch agents and automatic updaters that keep running even if you only use basic button mappings.

LinguaX is native, ~10 MB, local-first, with no account and no behavioral telemetry — plus optional **iCloud (CloudKit)** sync across Macs and manual **Import / Export** for mouse configs. It covers every MX Master 3S input, adds **Modifier Hold** for instant push-to-talk, configurable directional drag gestures (Release / Threshold / Interval), in-app hardware DPI and SmartShift control via HID++, and app-scoped overrides, while also working with any USB or Bluetooth mouse alongside your Logitech hardware.

## Migration steps

Before you uninstall anything, write down the mappings you actually use — the muscle memory is what you're preserving, not the tool.

```mermaid
flowchart TD
    E[Note your Options+ mappings on paper] --> Q[Quit and uninstall Options+<br/>app · agents · prefs]
    Q --> B[Reboot once]
    B --> D[Install LinguaX, grant permissions]
    D --> M[Recreate mappings with the<br/>equivalence table below]
    M --> V[Validate one full work session]
```

### 1. Export your Options+ mappings on paper

Options+ has no proper export. Open it, click **MX Master 3S → Buttons**, and jot down each button's current binding. Do the same for gestures on the Thumb button (Options+ calls it "Gesture button"). Two minutes here saves you an hour of "which button was Mission Control again?" later.

### 2. Quit and uninstall Options+

Quit Options+ from its menu bar item, then:

```
# Delete the app
sudo rm -rf "/Applications/logioptionsplus.app"

# Remove background agents
launchctl remove com.logi.optionsplus.updater 2>/dev/null || true
rm -f ~/Library/LaunchAgents/com.logi.optionsplus*.plist
sudo rm -f /Library/LaunchDaemons/com.logi.optionsplus*.plist

# Remove preferences and caches
rm -rf ~/Library/Application\ Support/logioptionsplus
rm -rf ~/Library/Caches/com.logi.optionsplus
rm -rf ~/Library/Logs/logioptionsplus
```

Reboot once — some Options+ agents only unload cleanly at logout.

### 3. Keep or drop your Bolt receiver

The Bolt receiver is protocol, not software — LinguaX supports it out of the box. If your MX Master 3S is paired to Bolt, leave it alone. If you were on Bluetooth and want to switch to Bolt (more reliable across sleep/wake), our [in-browser pairing tool](/tools/pair-logitech-receiver) can pair a Bolt receiver without any Logitech software installed.

### 4. Install LinguaX and re-apply your mappings

Download LinguaX from the [Installation guide](/docs/getting-started/installation), grant **Accessibility** and **Input Monitoring** permissions, then open the **Mouse** workspace. Your 3S appears immediately, recognised by VID:PID with HID++ 2.0 support.

For each button you wrote down in step 1, find the equivalent slot in the table below and re-apply the binding.

## Mapping equivalence: Options+ → LinguaX

| Logi Options+ name | LinguaX slot / control | Notes |
|---|---|---|
| Left / Right click | `Left` / `Right` | Handled by macOS directly (not remappable) |
| Wheel click (middle) | `Middle` (`M`) | Supports Click, Double-Click, Long Press, Directional Drag, or Modifier Hold |
| Back / Forward (thumb-side) | `Side 1` / `Side 2` (`S1` / `S2`) | Full gesture support (Click, Double-Click, Long Press, Directional Drag, or Modifier Hold) |
| Gesture button | `Thumb` (`T`) | Options+ uses click + 4-way drag; LinguaX exposes Click, Double-Click, Long Press (0.5s via HID++), 4-way Directional Drag (Release / Threshold / Interval), and Modifier Hold |
| Horizontal thumb wheel | `WL` / `WR` | MX Master 3S uses a horizontal thumb wheel (not a tilting main wheel). Unmapped, it scrolls horizontally; mapped, `WL` / `WR` support Click actions |
| MagSpeed toggle key | `Scroll Mode` (`SM`) | Supports button/gesture mapping; you can also bind **Toggle Scroll Wheel Mode** (SmartShift / ratchet vs. free-spin) from the Mouse action menu |
| SmartShift / wheel mode toggle | **Toggle Scroll Wheel Mode** (`Mouse` action menu) | Toggles ratchet and free-spin wheel modes over HID++. Pair with LinguaX's global smooth scrolling (**Min Step / Speed Gain / Duration**, per-app on/off) for fine scroll feel |
| Hardware DPI | **Mouse → Pointer & Scroll → DEVICE → DPI** slider | Adjusts hardware DPI directly in-app over HID++ (Bluetooth or Bolt receiver) — saved per device and restored after sleep/reconnect, independent of the macOS **Pointer Speed** slider |

## Common migration pitfalls

- **Both tools active at once.** If Options+ is still running when you first launch LinguaX, whichever loads later wins the mapping — behaviour becomes unpredictable. Fully uninstall Options+ (or revoke its Input Monitoring permission) before configuring LinguaX.
- **Sleep/wake state.** Right after removing Options+, macOS may take one sleep cycle to fully release the HID device. If the 3S looks stuck, put the Mac to sleep and wake it once.
- **Easy-Switch state.** The three Easy-Switch slots on the mouse (1/2/3) are stored on the mouse itself, not by any software — they survive migration.
- **Cloud-synced Options+ profiles.** If you had cloud sync on, deleting Options+ locally does not delete the profile from Logitech's servers. Sign in to Options+ on another device to purge those if you want a clean cloud slate.
- **Bolt receiver "orphaned".** If you unpair via Options+ but the pairing table gets confused, use LinguaX's [in-browser pairing tool](/tools/pair-logitech-receiver) to list and unpair devices on the receiver directly.

## After migration — build on top

Once you've reproduced your Options+ mappings, the migration is done — and you can add workflows that Options+ doesn't include on macOS:

- **Push-to-talk on the Thumb button (`T`).** Assign **Modifier Hold** (instant hold-and-release, with no 0.5s delay) — use `Fn` for macOS Dictation or Typeless, or a left/right modifier such as `Right Option` for Wispr Flow or superwhisper. (Modifier Hold injects modifier keys only, not regular keys like `Space`.)
- **Directional drag.** Hold and drag `T` left or right to switch macOS Spaces without lifting your hand.
- **App-scoped overrides (App Scope).** Give the same button a different action per app, and toggle smooth scrolling on or off per app.

The full walkthrough with copy-paste recipes lives in [MX Master 3S on Mac — Full Control with LinguaX](/docs/mouse-plus/models/mx-master-3s).

## Related docs

- [MX Master 3S on Mac (complete setup guide)](/docs/mouse-plus/models/mx-master-3s)
- **Upgraded to the MX Master 4?** See [MX Master 4 on Mac](/docs/mouse-plus/models/mx-master-4) — same migration flow with the added Actions Ring (`AR`) input.
- **On MX Master 3 or earlier?** See [MX Master 3 on Mac](/docs/mouse-plus/models/mx-master-3) — the older gen with the same slot layout and mapping surface.
- **Travel setup?** [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) shares the same LinguaX flow with fewer buttons.
- [Compatible Mouse Models](/docs/mouse-plus/device-compatibility)
- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
- [The Lightweight Logi Options+ Alternative for macOS](/docs/comparisons/logi-options-plus-alternative-macos)
