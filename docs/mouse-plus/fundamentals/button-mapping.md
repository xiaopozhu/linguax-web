---
title: Button & Side-Button Mapping
description: "Map mouse side buttons, thumb buttons, wheel tilt, and Logitech extra keys to macOS system actions, shortcuts, Apple Shortcuts, SmartShift, or Modifier Hold."
image: /img/linguax-mouse-settings.png
keywords:
  - mouse button mapping macos
  - map side buttons mac
  - mx master thumb button mac
  - mouse modifier hold push to talk
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Button & Side-Button Mapping

macOS leaves extra mouse buttons largely unused. In LinguaX's **Mouse** workspace, click any highlighted button slot on your mouse diagram to bind side buttons, middle click, thumb buttons, wheel tilt, and model-specific keys to real macOS workflows.

## Named button slots

LinguaX uses consistent slot names instead of raw device button numbers (which vary across hardware and drivers). The primary **Left** and **Right** buttons are intentionally non-configurable to prevent accidental lockouts.

| Slot | Physical control | Availability | Supported gestures |
| --- | --- | --- | --- |
| `M` | Middle button (wheel click) | All mice | Full gesture set |
| `S1` – `S4` | Side buttons (Back / Forward / extra side keys) | Mice with side buttons | Full gesture set |
| `T` | Thumb-rest button (MX Master) or top DPI/pointer-speed key (Logi Lift, M850 L) | Recognized Logitech models | Full gesture set (Thumb Long Press requires Logitech HID++) |
| `SM` | Scroll Mode key behind the scroll wheel | MX Master & MX Anywhere models | Full gesture set |
| `WL` / `WR` | Horizontal thumbwheel (MX Master 3/3S/4) or wheel tilt left/right (M720, G502, etc.) | Supported Logitech models | **Click only** (unmapped wheel tilt continues scrolling when held) |
| `AR` | Actions Ring button | MX Master 4 | Full gesture set |
| `G7` / `G8` / `G9` | Extra G-keys | G502 X / HERO / Proteus Spectrum | Full gesture set |
| `Extra 1` – `Extra 5` | Additional vendor buttons | Supported multi-button models | Model-dependent |

Check your exact mouse in the [Mac Mouse Compatibility Database](/tools/mouse-compatibility).

## Available action categories

Select a button slot on the left, click any gesture row in the middle column, and choose an action on the right:

- **System Features & Apps & Windows** — Mission Control, Launchpad, Show Desktop, Control/Notification Center, Dark Mode, Lock Screen, Stage Manager, window operations, and **Open Application**.
- **Document Editing & Finder Actions** — copy/paste/undo commands, Finder navigation, **Empty Trash**, and quick file operations.
- **Screenshot & Recording** — native macOS screenshot actions including copy-to-clipboard capture variants.
- **Tabs & Navigation** — Back, Forward, tab switching, and page navigation.
- **Gestures & Scrolling** — fluid **Switch Space Left / Right** (via native macOS trackpad gesture transitions), **Trackpad Zoom** (hold mapped button and scroll wheel), and **Scroll Left / Scroll Right**.
- **Developer** — **Inspect Element**, **Hard Refresh**, **Copy File Path**, and **Open Terminal Here**.
- **Media Control** — Play/Pause, Next/Previous Track, Volume Up/Down, and Mute.
- **Automation** — run any **Apple Shortcut** built in macOS Shortcuts.
- **Toggle Scroll Wheel Mode** — switch compatible Logitech mice between ratchet and free-spin (SmartShift).
- **Keyboard Shortcut** — record any key combination, including `Fn` combos (such as `Fn + Space`), standalone **Delete (`⌫`) / Forward Delete (`⌦`)**, already-bound system combos, and **separate Left / Right** Command, Option, Control, and Shift keys. Click `×` to clear a recording.
- **Modifier Hold** *(dedicated gesture row)* — hold `Fn (Globe)` or any **Left / Right** `Command`, `Control`, `Shift`, or `Option` key for the exact duration you hold the mouse button.

```mermaid
flowchart TD
    P[Select button slot & gesture] --> A{Action category}
    A --> SYS[System / Apps & Windows /<br/>Finder / Screenshot / Developer]
    A --> NAV[Tabs & Navigation /<br/>Gestures & Scrolling / SmartShift]
    A --> MED[Media Control &<br/>Apple Shortcuts]
    A --> KS[Keyboard Shortcut<br/>incl. Fn, Delete, L/R modifiers]
    A --> MH[Modifier Hold row<br/>Fn or L/R ⌘ ⌥ ⌃ ⇧]
    MH -. press-and-release .-> PTT[Push-to-Talk & one-handed modifier workflows]
```

<ThemedImage
  alt={"LinguaX Mouse workspace showing MX Master 3S button slots, Side 2 gestures, and the expanded Action menu with System Features, Apps & Windows, Gestures & Scrolling, Developer, Media Control, Automation, Toggle Scroll Wheel Mode, and Keyboard Shortcut"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

:::note Where to find AppleScript and Switch Input Source
- **Custom Script (AppleScript)** is configured in the **Keyboard** workspace — see [AppleScript & Apple Shortcuts](/docs/keyboard/applescript-and-shortcuts).
- **Direct Input Source switching** is configured in **Input Sources → Shortcuts** — see [App & Website Rules](/docs/input-source/app-and-website-rules).
:::

## Modifier Hold (Push-to-Talk and modifier workflows)

Choosing **Modifier Hold** on a button injects your selected modifier the instant you press the button and releases it the moment you let go:

- **Voice input / Push-to-Talk:** Select **Fn** for macOS Dictation or Typeless, or select a specific modifier (such as **Right Option**) if your voice tool uses one. See [Push-to-Talk Voice Typing with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac).
- **One-handed shortcuts:** Bind **Left Command** or **Left Shift** to a side button for one-handed `⌘`-clicking links or `⇧`-selecting items.
- **Exclusive per button:** Saving Modifier Hold replaces other gestures on that same button so press-and-release timing has zero latency.

## Verify with Test Gestures

Click **Test Gestures** in the left column of the **Mouse** workspace after editing mappings to confirm your presses fire as expected. If a button is not registering, click **Buttons or scrolling not working?** right below it or open [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools).

## Related docs

- [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping)
- [How to Map Mouse Side Buttons on macOS](/docs/mouse-plus/recipes/map-mouse-side-buttons-macos)
- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Shortcuts & Hotkeys](/docs/concepts/shortcut-and-hotkeys)
