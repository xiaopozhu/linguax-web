---
title: Shortcuts and Hotkeys
sidebar_label: Shortcuts & Actions
description: "Configure global keyboard shortcuts, 9 Logitech consumer keys, preset text, AppleScript, and Apple Shortcuts in LinguaX — with full action matrix."
image: /img/linguax-keyboard.png
keywords:
  - linguax shortcuts
  - mac hotkey actions
  - applescript mouse button mac
  - logitech consumer keys mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Shortcuts and Hotkeys

The **Keyboard** workspace lets you trigger macOS system controls, app launches, preset text snippets, **Apple Shortcuts**, and local **AppleScript** from global hotkeys — organized into **All Shortcuts**, **Media & System**, **Apps & Content**, and **Automation**, with live status in **Shortcut Overview**.

<ThemedImage
  alt={"LinguaX Keyboard workspace showing All Shortcuts grouped into Media & System, Apps & Content, and Automation with Global Shortcuts Ready status"}
  sources={{
    light: useBaseUrl('/img/linguax-keyboard.png'),
    dark: useBaseUrl('/img/linguax-keyboard-dark.png'),
  }}
  width="640"
/>

## Trigger types

LinguaX supports three trigger sources:

1. **Standard global keyboard shortcuts** — any modifier combination (`⌘`, `⌥`, `⌃`, `⇧`, `Fn`, including separate Left/Right modifiers), plus single-key triggers on whitelisted keys (**F1–F19**, navigation keys, and standalone **Delete `⌫` / Forward Delete `⌦`**). Use the `×` button in the recorder to clear a recorded shortcut.
2. **Logitech HID consumer keys (9 fixed keys)** — LinguaX listens on the HID Consumer Page specifically for **Calculator**, **Back**, **Forward**, **Play/Pause**, **Next**, **Previous**, **Volume Up**, **Volume Down**, and **Mute** on compatible Logitech keyboards. *(Arbitrary non-standard media keys outside these 9 are not guaranteed.)*
3. **Mouse buttons and gestures** — configured in the **Mouse** workspace (see [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)).

## Action availability by workspace

Different entry points expose the actions that make sense for that trigger:

| Action | Keyboard workspace | Mouse workspace | Input Sources → Shortcuts |
| --- | :---: | :---: | :---: |
| **System Features / Settings** (Mission Control, Dark Mode, screenshots, window & Finder controls, Developer tools) | Yes *(see mouse-only note)* | Yes | — |
| **Media Control** (Play/Pause, Next/Prev, Volume, Mute) | Yes | Yes | — |
| **Open Application** | Yes | Yes | — |
| **Run Apple Shortcuts** | Yes | Yes | — |
| **Paste Preset Text** | **Yes** | — | — |
| **Custom Script (AppleScript)** | **Yes** | — | — |
| **Keyboard Shortcut** (send recorded key combo) | — | **Yes** | — |
| **Modifier Hold** (`Fn` or Left/Right `⌘ ⌥ ⌃ ⇧`) | — | **Yes** | — |
| **Toggle Scroll Wheel Mode (SmartShift)** | — | **Yes** (compatible Logitech) | — |
| **Switch Input Source** (direct layout jump) | — | — | **Yes** |

:::note Mouse-only system actions
Three system presets are intentionally mouse-only and are not exposed on keyboard triggers: **Switch Space Left / Right** (uses native trackpad gesture transitions), **Empty Trash**, and **Open Terminal Here**.
:::

## Adding a keyboard shortcut

1. Confirm **Input Monitoring** and **Accessibility** show **Granted** in **General → Permissions**.
2. Open **Keyboard** in the left sidebar and click **+ Add**.
3. Click the shortcut field and press your desired key combination (or one of the 9 Logitech consumer keys).
4. Pick an action category (**Media & System**, **Apps & Content**, or **Automation**) and save.
5. Verify **Global Shortcuts · Ready** appears in the right **Shortcut Overview** column, then test your shortcut in another app.

## Custom Script & Apple Shortcuts

- **Custom Script** executes **AppleScript** locally (`NSAppleScript`) and ships **3 built-in templates**: **Restart Dock**, **Copy Current Path**, and **Clear Pasteboard**. Shell commands can be invoked via AppleScript's `do shell script`.
- **Run Apple Shortcuts** triggers any workflow from macOS's built-in **Shortcuts** app on both keyboard and mouse triggers.

For examples, permissions, and troubleshooting, read [AppleScript & Apple Shortcuts](/docs/keyboard/applescript-and-shortcuts).

## Avoiding shortcut collisions

- Avoid overriding core macOS shortcuts (`⌘ Space`, `⌘ Tab`, `⌘ Q`, `⌘ W`) or essential IDE bindings.
- If a shortcut you want to record is already bound to another action, LinguaX's recorder captures the key combination cleanly without triggering menu commands, and lets you reassign it deliberately.
- Enable **General → General → Show Action Feedback** while testing new shortcuts so a brief on-screen badge confirms each trigger fired.

## Related docs

- [AppleScript & Apple Shortcuts](/docs/keyboard/applescript-and-shortcuts)
- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
- [Setup for Developers](/docs/getting-started/setup-for-developers)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
