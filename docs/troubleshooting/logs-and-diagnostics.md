---
title: Logs and Diagnostics
description: "Open LinguaX Diagnostics Center under General → Support, capture and export logs safely, and prepare a clear bug report for hello@linguax.app."
keywords:
  - linguax logs
  - linguax diagnostics
  - linguax bug report
  - linguax support email
---

# Logs and Diagnostics

When a mouse button, scroll gesture, input-source rule, or AIx action behaves unexpectedly, a diagnostic bundle from **Diagnostics Center** lets us pinpoint the cause in minutes instead of days of back-and-forth.

## Open Diagnostics Center {#how-to-enable-diagnostics-in-release-build}

### Capture and export {#session-unlock-from-settings}

1. Open LinguaX and go to **General → Support** in the left sidebar.
2. Click **Diagnostics Center** under **Diagnostics**. Capture starts automatically the moment the panel opens.
3. **Keep the Diagnostics Center panel open** while you reproduce the issue once or twice (for example, press the unresponsive side button or switch between two browser tabs).
4. Click **Export Diagnostics** to save the bundle, then close the panel — capture stops automatically when you close it.
5. Email the exported bundle and your reproduction steps to **[hello@linguax.app](mailto:hello@linguax.app)**.

```mermaid
flowchart TD
    S["General → Support"] --> D["Open Diagnostics Center<br/>(capture starts automatically)"]
    D --> R["Keep panel open &<br/>reproduce the issue"]
    R --> E["Click Export Diagnostics<br/>& close panel (capture stops)"]
    E --> A["Email bundle + steps to<br/>hello@linguax.app"]
```

### What Diagnostics Center records (and what it excludes)

Diagnostics Center displays and exports three technical views:
- **Lifecycle summary** — app version, macOS version, permission states, and sleep/wake transitions.
- **Device capability matrix** — connected mice, VID:PID, connection path (Bluetooth / Bolt / Unifying / LIGHTSPEED / Wired USB), and detected HID++ capabilities.
- **Real-time event stream** — live button/gesture/scroll/rule events while the panel is open.

:::info Privacy protection in diagnostic exports
Diagnostic exports contain application and device logs only. They **do not** include typed text, clipboard contents, AIx input/output text, or license-file contents. Still, avoid attaching screenshots that expose passwords or private customer data.
:::

## Bug report checklist

Include the relevant details below when emailing **[hello@linguax.app](mailto:hello@linguax.app)**:

- **Environment:** LinguaX version (shown in bottom-left corner or **General → About & License**) and macOS version.
- **For Mouse issues:** Exact mouse model, connection type (Bluetooth / Bolt / Unifying / LIGHTSPEED / Wired USB), and whether another mouse utility is installed.
- **For Input Sources issues:** Affected app or browser name, affected domain (if Web Rule), and expected vs actual input source.
- **For AIx issues:** Service mode (**LinguaX AI** vs **Your API**), foreground app, and exact error text.
- **Concise reproduction steps:**
  1. Open `<app or website>`.
  2. Perform `<action or switch from A to B>`.
  3. **Expected:** `<what should happen>`.
  4. **Actual:** `<what happened instead>`.

## Quick pre-flight check before sending

1. Confirm **General → Permissions** shows **Granted** for both **Accessibility** and **Input Monitoring**.
2. Quit and reopen LinguaX once to rule out a stale post-upgrade state.
3. If the issue is mouse-related, test once in **Mouse → Test Gestures**.

## Feedback reward policy

Emails to **[hello@linguax.app](mailto:hello@linguax.app)** go straight to the author — no support ticket bots or tiered queues. Half of LinguaX's hardware and macOS fixes started with someone spending two minutes exporting a diagnostic bundle.

If your bug report or feature feedback is accepted and shipped in a LinguaX release, Ermulin Studio grants a **1-year license** as a thank-you.

## Related docs

- [Mouse Issues](/docs/troubleshooting/mouse-issues)
- [Common Issues](/docs/troubleshooting/common-issues)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
