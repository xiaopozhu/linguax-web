---
title: Conflicts with Other Tools
description: "Resolve conflicts between LinguaX and other mouse or IME utilities on macOS — isolation test, revoking Input Monitoring, and clean migration."
keywords:
  - mouse tool conflict mac
  - linearmouse conflict linguax
  - logi options conflict mac
  - mac mouse fix conflict
---

# Conflicts with Other Tools

Running two utilities that hook the same macOS low-level mouse or keyboard event stream — such as **Logi Options+**, **Mos**, **LinearMouse**, **BetterMouse**, **Mac Mouse Fix**, **SteerMouse**, or **Scroll Reverser** alongside LinguaX — causes fighting event taps. Assign **one owner per responsibility** to eliminate conflicts permanently.

## Mouse tool conflict symptoms

- Scrolling double-smooths, stutters, or flips direction unexpectedly.
- Side-button or gesture mappings fire twice, or never reach LinguaX.
- Pointer Speed or DPI jumps back to another value after moving the mouse.
- A button works in some apps and fails in others because another tool claims it first.

### Quick isolation test

1. Quit all other mouse utilities (including menu-bar helpers and background agents).
2. Keep only LinguaX running.
3. Open **Mouse → Test Gestures** and test smooth scrolling, one side button, and one gesture.

If behavior immediately stabilizes, another utility was intercepting the event stream.

## Resolve mouse-utility conflicts (Options+, Mac Mouse Fix, …) {#mouse-utility-conflict}

Choose either Option A (fast and reversible) or Option B (cleanest long-term):

### Option A — Revoke Input Monitoring from the other tool (reversible)

1. Open **System Settings → Privacy & Security → Input Monitoring** (and **Accessibility** — or **System & App Protection Override** on [macOS 27.3+](/docs/troubleshooting/permissions-on-macos#macos-27-3)).

   <img src="/img/macos-privacy-input-monitoring-panel.jpg" alt="macOS Privacy & Security showing Input Monitoring and Accessibility" width="80%" />

2. Toggle the conflicting tool **OFF** and keep **LinguaX ON**.

   <img src="/img/revoke-conflict-tool-input-monitoring.jpg" alt="Turn off Input Monitoring for the conflicting tool" width="80%" />

3. **Verify:** Open **Mouse → Test Gestures** (or **General → Support → Diagnostics Center → Realtime Events**, see [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)) and press your side button to confirm events flow straight into LinguaX.

**Good to know:** Hardware settings already stored on the mouse firmware (such as keyboard backlighting or receiver pairing) remain intact even when Options+ loses Input Monitoring. For **Pointer Speed**, **hardware DPI**, and **SmartShift** wheel mode on compatible Logitech mice, LinguaX controls them natively — see [Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed).

### Option B — Uninstall the other tool (clean slate)

If you no longer need the other tool's remaining features, uninstalling prevents background agents from waking back up after future macOS updates:

- **Logi Options+:** Run Logitech's built-in uninstaller and clear leftover LaunchAgents in `~/Library/LaunchAgents/com.logi.optionsplus.*`. Full steps in [MX Master 3S Mac Setup Without Logi Options+](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options#2-quit-and-uninstall-options).
- **Mac Mouse Fix:** Use **Uninstall** from the Mac Mouse Fix menu.
- **Others:** Quit the app, remove it from Login Items, and move it to the Trash.

### Which option should you pick?

- **Revoke permission (Option A):** You still keep Logi Options+ specifically for **Logitech Flow**, keyboard backlighting, or vendor firmware updates.
- **Uninstall (Option B):** LinguaX already covers your scrolling, button/gesture mapping, Pointer Speed, hardware DPI, and SmartShift — you want one clean native tool.

## Input-method switcher conflicts

Running another automatic input-source switcher (such as Input Source Pro or Karabiner IME rules) alongside LinguaX **Input Sources** can cause layouts to bounce back and forth after switching windows:

1. Quit or disable automatic switching in the other utility.
2. Keep one single owner for automatic input-source switching.
3. Test one App Rule and one Web Rule to confirm transitions settle cleanly.

## Recovery sequence

Follow this isolation loop whenever two mouse or input utilities appear to fight over events:

```mermaid
flowchart TD
    S([Doubled or fighting behavior]) --> Q[Quit other mouse & IME utilities]
    Q --> B[Verify LinguaX alone<br/>Test Gestures + one rule]
    B --> R{Stable on its own?}
    R -- No --> LG[Open General → Support →<br/>Diagnostics Center & export logs]
    R -- Yes --> E[Re-enable other tools one at a time]
    E --> C{Conflict returns?}
    C -- No --> D[Done — clean coexistence]
    C -- Yes --> N[Revoke Input Monitoring or disable<br/>only the overlapping feature in that tool]
    N --> E
```

## Related docs

- [Mouse Issues](/docs/troubleshooting/mouse-issues)
- [Common Issues](/docs/troubleshooting/common-issues)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)
