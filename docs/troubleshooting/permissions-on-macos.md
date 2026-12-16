---
title: Permissions on macOS
description: "Which macOS permissions LinguaX needs and why — Accessibility (and macOS 27.3 System & App Protection Override), Input Monitoring, and optional Automation."
image: /img/linguax-permissions.png
keywords:
  - linguax permissions
  - accessibility permission mac mouse
  - input monitoring permission mac
  - macos 27.3 system and app protection override
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Permissions on macOS

LinguaX uses **two core macOS Privacy & Security permissions** — **Accessibility** and **Input Monitoring** — plus optional per-app **Automation** prompts when AppleScript or browser text access interacts with another app. LinguaX **never** needs Full Disk Access.

## Permissions matrix

| Permission | What it enables | Required for |
| --- | --- | --- |
| **Accessibility** *(macOS 27.3+: **System & App Protection Override**)* | Mouse event tap, smooth scrolling, Pointer Speed, keyboard shortcut injection, reading active browser tab URLs, and reading selected text for AIx | **Mouse**, **Keyboard output**, **Input Sources Web Rules**, **AIx selection menu** |
| **Input Monitoring** | HID device management and capturing mouse buttons / global keyboard shortcuts | **Mouse** button & HID++ capture, **Keyboard** shortcuts |
| **Automation** *(optional, per target app)* | Controlling Finder / System Events via AppleScript or reading browser text for AIx / Web Rules | Prompted by macOS only when you run a script or browser feature that needs it |
| **Full Disk Access** | **Not used** | Never required — do not grant it to troubleshoot LinguaX |

:::note App-level input switching needs no Accessibility
**Input Sources → App Rules** work without Accessibility permission. Only **Web Rules** (reading the active browser tab URL), Mouse features, Keyboard actions, and AIx selection reading require Accessibility.
:::

## How to check and grant permissions

1. Open LinguaX and go to **General → Permissions**.
2. Click **Open Settings** on **Accessibility** and **Input Monitoring** to jump straight to the matching macOS System Settings pane.
3. Enable **LinguaX** in each pane and return to LinguaX — both cards update automatically to **Granted**.
4. If a newly enabled permission still displays **Required**, quit and reopen LinguaX.

<ThemedImage
  alt={"LinguaX General → Permissions screen showing Accessibility and Input Monitoring both Granted with Open Settings buttons"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## macOS 27.3 and later {#macos-27-3}

macOS 27.3 splits the former **Device Control and Data Access** setting into **System & App Protection Override** and **Accessibility**. The new **Accessibility** list is reserved for assistive technologies such as screen readers, so LinguaX does not appear there. On macOS 27.3, the permission LinguaX calls **Accessibility** is granted in **System & App Protection Override**. See Apple's [macOS 27.3 release notes](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes).

Permissions granted before upgrading to macOS 27.3 remain in effect — if LinguaX already works, leave the existing grant in place. For a new installation or a missing grant:

1. Open **System Settings → Privacy & Security → System & App Protection Override**.
2. Scroll down, click **+**, and select `/Applications/LinguaX.app` (macOS no longer shows an automatic request prompt for this pane, and dragging the app into the list does not work).
3. Choose **Override System Protections** — **not** **Choose Apps** — and confirm with your password.
4. Return to LinguaX. Status updates automatically; if a feature still does not respond, quit and reopen LinguaX.

If you already added LinguaX with **Choose Apps**, click **ⓘ** next to LinguaX and enable **Control Your Entire Mac and All Apps**.

**Why full override is required:** Mouse gestures, button mappings, smooth scrolling, and global shortcuts intercept system-wide events regardless of which app is in front. A grant limited to **Choose Apps** stops macOS from delivering those system-wide events even though LinguaX appears in the list.

Additional macOS 27.3 notes:
- A menu bar indicator or Live Activity while LinguaX uses System & App Protection Override is expected macOS behavior. To make it less prominent, click **ⓘ** next to LinguaX in **System & App Protection Override** and turn off Live Activity (a quieter menu bar icon remains while active).
- **Input Monitoring** remains a separate permission in Privacy & Security.
- Apple fixed the earlier macOS 27.3 beta issue affecting **Safari and other WebKit apps** in the macOS 27.3 release (26C62). If Web Rules fail only in Safari on an early 27.3 beta, update to the macOS 27.3 release.
- For full background, read our [macOS 27.3 permissions blog post](/blog/macos-27-3-permissions-linguax).

## Symptom-to-permission decision tree

Pick the symptom you are seeing to identify which macOS permission to verify first:

```mermaid
flowchart TD
    S([Which feature stopped working?]) --> AS[App-level input switch]
    S --> DS[Web Rules / browser domain]
    S --> MS[Mouse scroll / buttons / shortcuts]
    S --> AX[AIx selection menu]
    S --> SC[AppleScript action]
    AS --> OK1[No extra permission needed —<br/>check App Rule & Automatic Switching]
    DS --> N2{Accessibility /<br/>Protection Override granted?}
    N2 -- No --> R1[Grant Accessibility, relaunch]
    N2 -- Yes --> OK2[Check browser support<br/>Firefox is unsupported]
    MS --> N3{Both Accessibility &<br/>Input Monitoring granted?}
    N3 -- Missing one --> R2[Grant both, quit & reopen]
    N3 -- Both --> OK3[Check Test Gestures &<br/>Conflicts with Other Tools]
    AX --> N5{Accessibility + AIx<br/>consent & menu enabled?}
    N5 -- No --> R5[Enable in AIx → Overview & Service]
    N5 -- Yes --> OK5[Check app exclusions & browser access]
    SC --> N4{Automation prompt<br/>approved for target app?}
    N4 -- No --> R3[Approve in Privacy & Security → Automation]
    N4 -- Yes --> OK4[Test script in Script Editor]
```

## Recovery flow after a macOS update

If permissions appear toggled on after a macOS upgrade but LinguaX stops responding (a known macOS TCC quirk):

1. Quit LinguaX completely.
2. In **System Settings → Privacy & Security**, select **LinguaX** in **Input Monitoring** and **Accessibility** (or **System & App Protection Override** on macOS 27.3+), click **−** to remove the stale entry, then click **+** to re-add `/Applications/LinguaX.app`.
3. Reopen LinguaX and verify both cards show **Granted** in **General → Permissions**.

## Related docs

- [First Run](/docs/getting-started/first-run)
- [Mouse Issues](/docs/troubleshooting/mouse-issues)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)
