---
title: Common Issues
description: "Fix common LinguaX issues on macOS — mouse actions, input-source switching, browser domain rules, scripts, AIx selection menu, and macOS 27.3 permissions."
keywords:
  - linguax not working
  - input source not switching mac
  - linguax troubleshooting
  - linguax web rules not working
---

# Common Issues

Use this page to isolate and fix the most frequent LinguaX issues across **Mouse**, **Keyboard**, **Input Sources**, and **AIx**.

## Mouse problems

Scrolling, side buttons, gestures, Pointer Speed / DPI, and device recognition have a dedicated symptom-by-symptom guide:
- [Mouse Issues](/docs/troubleshooting/mouse-issues)

**Buttons or scrolling stopped working right after installing LinguaX?** Another mouse utility (Logi Options+, Mac Mouse Fix, BetterMouse, Mos, LinearMouse) may be intercepting the same event stream. Revoking Input Monitoring on the other tool usually fixes it immediately — see [Resolve mouse-utility conflicts on macOS](/docs/troubleshooting/conflicts-with-other-tools#mouse-utility-conflict).

## 1. Input source does not switch for an app

Quick checks:
- Confirm LinguaX is running (check the menu bar icon — or reopen LinguaX from Spotlight/Finder if you turned off **Show Menu Bar Icon** in **General → General**).
- Confirm the top-right **Pause** pill is **not** paused (`General → General → Enable LinguaX` is on).
- Confirm **Input Sources → Source Settings → Automatic Switching** is toggled on.

Fix:
1. Check **Input Sources → App Rules** to make sure the app is mapped to the right layout.
2. Quit any other input-method switcher running alongside LinguaX.
3. Switch away to Finder and back to the target app to verify.

## 2. Browser website (domain) rule does not trigger

Quick checks:
- **Browser supported?** Web Rules work in **Safari, Chrome, Edge, Brave, Opera, and Arc**. **Firefox is not supported** for domain rules.
- **Accessibility permission granted?** App Rules work without Accessibility, but Web Rules require it. On **macOS 27.3+**, confirm LinguaX is added under **System Settings → Privacy & Security → System & App Protection Override** with **Override System Protections** (not **Choose Apps**) — see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3).
- **Domain format clean?** Enter just the domain (for example `google.com` or `docs.example.com`) without `https://` or paths.

Fix:
1. Verify **General → Permissions** shows **Accessibility: Granted**.
2. Check whether a more specific exact-host rule is overriding a parent-domain rule.
3. If you are still on an early macOS 27.3 beta and rules fail **only in Safari**, update to the macOS 27.3 release (Apple fixed the WebKit interaction issue in macOS 27.3 — see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3)).

## 3. Keyboard shortcut, AppleScript, or Apple Shortcut fails

Quick checks:
- Confirm **Global Shortcuts · Ready** appears in **Keyboard → Shortcut Overview** and **Input Monitoring** is **Granted** in **General → Permissions**.
- Confirm the hotkey is not claimed by macOS (`⌘ Space`, `⌘ Tab`) or another utility.

Fix:
1. For Custom Scripts, test one of the **three built-in AppleScript templates** (`Restart Dock`, `Copy Current Path`, `Clear Pasteboard`) first.
2. Approve any macOS **Automation** prompt when the script controls **Finder** or **System Events**.
3. If using `do shell script`, use full binary paths (for example `/opt/homebrew/bin/...`). See [AppleScript & Apple Shortcuts](/docs/keyboard/applescript-and-shortcuts).

## 4. AIx selection menu does not appear or fails

Quick checks:
- **Menu enabled & consented?** Open **AIx → Overview** (selection menu on) and **AIx → Service** (text-transfer consent accepted for the currently selected service; switching services resets consent).
- **App excluded?** Confirm the foreground app is not in your exclusion list under **AIx → Service**.
- **License & limits:** Confirm your LinguaX license is active, your selection is under **20,000 characters**, and — in **Your API** mode — your endpoint URL, model name, and API key are valid.
- **Browser access:** Enable browser text access in **AIx → Service** and approve any Automation prompt.

## Recommended debug order

Work through these five checks in order to narrow down almost any issue in under two minutes:

```mermaid
flowchart TD
    S([Feature not firing]) --> A{LinguaX running &<br/>not Paused?}
    A -- No --> R1[Open LinguaX & resume<br/>top-right Pause / Enable LinguaX]
    A -- Yes --> P{General → Permissions:<br/>Accessibility + Input Monitoring Granted?}
    P -- No --> R2[Grant permissions<br/>macOS 27.3: Override System Protections<br/>then quit & reopen]
    P -- Yes --> M{Rule / mapping /<br/>scope accurate?}
    M -- No --> R3[Check APP SCOPE, Web Rule domain,<br/>or browser support no Firefox]
    M -- Yes --> O{Another mouse or IME<br/>utility running?}
    O -- Yes --> R4[Run isolation test &<br/>revoke conflicting permission]
    O -- No --> LG[Open General → Support →<br/>Diagnostics Center & export logs]
```

## Still stuck?

- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Mouse Issues](/docs/troubleshooting/mouse-issues)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics) — export a diagnostic bundle and email [hello@linguax.app](mailto:hello@linguax.app)
