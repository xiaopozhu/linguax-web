---
title: First Run
description: "First-run setup for LinguaX on macOS — grant Accessibility and Input Monitoring, tune smooth scrolling, test a mapping, and add your first rule."
image: /img/linguax-permissions.png
keywords:
  - linguax first run
  - linguax setup guide
  - mac mouse app permissions
  - linguax macos 27.3 permissions
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# First Run

This five-minute walkthrough gets LinguaX running cleanly on macOS without over-configuring. Start with permissions and one real win per module you care about — Mouse, Input Sources, Keyboard, and AIx all work independently.

## First-run flow at a glance

After granting permissions once, jump straight to whichever module you want to configure first:

```mermaid
flowchart TD
    A[Launch LinguaX from /Applications] --> B[Menu bar icon appears]
    B --> C[General → Permissions<br/>Grant Accessibility + Input Monitoring]
    C --> D{What do you want to set up first?}
    D --> M[Mouse: Smooth Scroll +<br/>one side-button mapping]
    D --> I[Input Sources: one App Rule +<br/>one Web Rule]
    D --> K[Keyboard / AIx:<br/>one shortcut or Quick Test]
    M --> V[Verify with Test Gestures]
    I --> V
    K --> V
```

## Step 1: Launch from Applications

1. Open **LinguaX** from `/Applications`.
2. Confirm the LinguaX icon appears in the macOS menu bar, then click it to open the main window.

<ThemedImage
  alt={"Schematic of the macOS menu bar showing where the LinguaX mouse icon appears next to system status icons"}
  sources={{
    light: useBaseUrl('/img/linguax-menubar-icon.svg'),
    dark: useBaseUrl('/img/linguax-menubar-icon-dark.svg'),
  }}
  width="720"
/>

## Step 2: Grant macOS permissions

1. In LinguaX's left sidebar, open **General → Permissions**.
2. Click **Open Settings** for **Accessibility** and **Input Monitoring**, and enable **LinguaX** in each macOS System Settings pane.
3. Return to LinguaX — both cards update automatically to **Granted** (if a newly granted toggle still shows Required, quit and reopen LinguaX).

- **Accessibility** enables mouse event interception, smooth scrolling, Pointer Speed, shortcut simulation, browser URL reading for website rules, and AIx text selection reading.
- **Input Monitoring** enables HID device detection and button/shortcut capture.
- App-level input-source switching works without Accessibility; website domain rules require it.

:::note macOS 27.3 and later
On macOS 27.3, Accessibility for LinguaX is granted under **System Settings → Privacy & Security → System & App Protection Override** (not the new Accessibility list, which is reserved for assistive technologies). Click **+**, select `/Applications/LinguaX.app`, and choose **Override System Protections** — **not** Choose Apps. See [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3) for the complete walkthrough.
:::

<ThemedImage
  alt={"LinguaX General → Permissions screen showing Accessibility and Input Monitoring both Granted"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## Step 3: Get your first Mouse win

Open **Mouse** in the left sidebar. The three-column layout puts your device diagram on the left, button gestures in the middle, and **Pointer & Scroll** on the right.

1. In **Pointer & Scroll → SMOOTH SCROLL**, toggle **Enabled** on and scroll a long webpage or document. (Holding `⌘`, `⌥`, `⌃`, `⇧`, or `Fn` temporarily pauses smoothing for zoom.)
2. Click a button marker on the mouse diagram (for example `S2`), select **Click**, and assign one high-frequency action such as **Mission Control** or **Back**.
3. Click **Test Gestures** under **CONFIGURATION** on the left to confirm your button press registers cleanly.

<ThemedImage
  alt={"LinguaX Mouse workspace showing MX Master 3S button slots, Side 2 gesture list, and Pointer & Scroll controls"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## Step 4: Try Input Sources (optional)

If you type in more than one language, open **Input Sources** in the left sidebar:

1. In the right **Source Settings** column, turn on **Automatic Switching** and pick your **Default Source** (for example `ABC`).
2. Open **App Rules**, click **+ Add**, and bind your main editor or chat app to its preferred input source.
3. Open **Web Rules**, click **+ Add**, and bind one high-frequency domain (for example `google.com` → `ABC`). Domain rules work in Safari, Chrome, Edge, Brave, Opera, and Arc (not Firefox).
4. Switch between those apps and tabs to verify the keyboard layout follows automatically.

<ThemedImage
  alt={"LinguaX Input Sources workspace showing App Rules and Source Settings with Automatic Switching enabled"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

## Step 5: Explore Keyboard and AIx (optional)

- **Keyboard:** Open **Keyboard** in the left sidebar and click **+ Add** to bind a global shortcut to a system setting, app launch, preset text, Apple Shortcut, or AppleScript template (approve any macOS **Automation** prompt on first run).
- **AIx:** Open **AIx → Service** to pick **LinguaX AI** or **Your API**, review and approve text transfer, then run a short sample in **AIx → Overview → Quick Test**.
- **Startup behavior:** Open **General → General** to enable **Launch at Login** and decide whether to keep **Show Action Feedback** and **Show Menu Bar Icon** enabled.

## Next reading

- [Quick Tour](/docs/getting-started/quick-tour) — five-minute check across all five sidebar pages
- [Mouse Overview](/docs/mouse-plus/overview) — smooth scrolling, gestures, hardware DPI, and app overrides
- [App & Website Rules](/docs/input-source/app-and-website-rules) — domain matching and priority details
- [AIx Text Actions](/docs/aix/overview) — built-in actions, custom prompts, and privacy controls
- [Common Issues](/docs/troubleshooting/common-issues) — quick fixes if something does not trigger
