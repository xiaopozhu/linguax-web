---
title: Quick Tour
description: "A five-minute guided tour of LinguaX's five sidebar workspaces — Mouse, Keyboard, Input Sources, AIx, and General."
image: /img/linguax-settings.png
keywords:
  - linguax quick tour
  - linguax walkthrough
  - mac mouse app tour
  - linguax interface guide
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Quick Tour

This guided tour walks through all five sidebar workspaces in LinguaX so you can see where every control lives and validate your setup in about five minutes.

## 1. Mouse — device, gestures, and Pointer & Scroll

Open **Mouse** (the first icon in the sidebar). The layout keeps everything for your active mouse visible side by side:

- **Left column:** Connected device status (model, connection type, and battery level on BLE / Logitech HID++ mice), interactive button diagram, **Test Gestures**, **Import / Export**, and **Clear All Configurations**.
- **Middle column:** **APP SCOPE** (`Global` or per-app overrides) and the full gesture list for whichever button slot you clicked (`Click`, `Double-Click`, `Long Press`, `Modifier Hold`, and four-way `Directional Drag`).
- **Right column (`Pointer & Scroll`):** Per-device **Pointer Speed** (plus a separate hardware **DPI** slider on compatible Logitech mice), global **Smooth Scroll** (`Enabled`, `Min Step`, `Speed Gain`, `Duration`), and **Reverse Vertical / Reverse Horizontal** toggles.

**1-minute check:** Enable Smooth Scroll, bind one side button (`S1` or `S2`) to **Mission Control**, and verify it fires in **Test Gestures**.

## 2. Keyboard — global shortcuts and automation

Open **Keyboard** to manage keyboard-triggered actions in three clean groups — **Media & System**, **Apps & Content**, and **Automation** — or review everything in **All Shortcuts**. The right **Shortcut Overview** column confirms that global shortcuts are ready.

<ThemedImage
  alt={"LinguaX Keyboard workspace showing All Shortcuts grouped into Media & System, Apps & Content, and Automation"}
  sources={{
    light: useBaseUrl('/img/linguax-keyboard.png'),
    dark: useBaseUrl('/img/linguax-keyboard-dark.png'),
  }}
  width="640"
/>

**1-minute check:** Click **+ Add**, bind a shortcut to **Toggle Dark Mode** or the built-in **Clear Pasteboard** AppleScript template, and trigger it once.

## 3. Input Sources — app rules, web rules, and direct shortcuts

Open **Input Sources** to keep your keyboard language aligned with what is in front of you:

- **Overview:** Active input sources and switching status.
- **Shortcuts:** Direct hotkeys to jump straight to a specific input source (no cycling).
- **App Rules:** Assign a default input source per app (works without Accessibility permission).
- **Web Rules:** Override the browser's input source by domain (exact host match first, then parent-domain fallback like `mail.google.com` → `google.com`, stripping `www.`). Works in Safari, Chrome, Edge, Brave, Opera, and Arc — not Firefox.
- **Source Settings (right column):** Master **Automatic Switching** toggle and **Default Source** fallback.

**1-minute check:** Add one App Rule (for example, your code editor → `ABC`) and one Web Rule, then switch between windows and browser tabs.

## 4. AIx — actions on selected text

Open **AIx** to run focused writing actions (**Polish**, **Proofread**, **Simplify**, **Expand**, **Translate**, **Summarize**, plus custom prompts) on text selected in supported apps:

- **Overview:** Check service status, toggle the selection menu, and try **Quick Test** on sample text (up to 20,000 characters; test text is never saved).
- **Actions:** Pin favorite actions to the top of the quick menu and drag to reorder.
- **Service:** Pick **LinguaX AI** (points) or **Your API** (OpenAI-compatible endpoint, API key stored in macOS Keychain), review text-transfer consent, and exclude apps where you never want the menu to appear.
- **Activity:** Review 7 days of local metadata (no text bodies stored).

**1-minute check:** Open **AIx → Service** to review or configure a service, then test a sentence in **AIx → Overview → Quick Test**.

## 5. General — behavior, permissions, license, and support

Open **General** (gear icon) for app-wide controls:

- **General:** **Enable LinguaX** (matches the top-right **Pause** pill), **Launch at Login**, **Show Menu Bar Icon**, **Automatic Updates**, **Show Action Feedback**, and **App Language**.
- **Permissions:** Live status and one-click **Open Settings** for **Accessibility** and **Input Monitoring**.
- **About & License:** Current version, trial or Lifetime status, and activation details.
- **Support:** Open **Diagnostics Center** to capture and export logs if anything misbehaves.

<ThemedImage
  alt={"LinguaX General settings screen showing Enable LinguaX, Launch at Login, Show Menu Bar Icon, Automatic Updates, and Show Action Feedback"}
  sources={{
    light: useBaseUrl('/img/linguax-settings.png'),
    dark: useBaseUrl('/img/linguax-settings-dark.png'),
  }}
  width="640"
/>

## Where to go next

- [Setup for Developers](/docs/getting-started/setup-for-developers) or [Setup for Designers](/docs/getting-started/setup-for-designers) — ready-to-copy setups
- [Mouse Overview](/docs/mouse-plus/overview) — deep dive into scrolling, gestures, and hardware DPI
- [Shortcuts & Hotkeys](/docs/concepts/shortcut-and-hotkeys) — action categories, Logitech consumer keys, and AppleScript
- [AIx Text Actions](/docs/aix/overview) — full setup for Translate, Polish, and Your API
