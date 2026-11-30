---
title: Permissions on macOS
description: "Which macOS permissions LinguaX needs and why — Accessibility and Input Monitoring, what each enables, and a recovery flow when features stop."
keywords:
  - linguax permissions
  - accessibility permission mac mouse
  - input monitoring permission mac
---

LinguaX depends on macOS permissions for accurate context detection and automation.

## Common symptoms

- input source does not switch after app change
- domain rules are inconsistent in browsers
- shortcut script actions fail on first run

LinguaX uses exactly two macOS permissions:

## Required permissions

- `Accessibility` (on macOS 27.3 and later, granted in **System & App Protection Override**; used for the mouse event tap, smooth scrolling, pointer speed, key simulation, and reading the front browser tab URL for website rules)
- `Input Monitoring` (used for HID device management)

> App-level input switching works without Accessibility; reading the browser URL for **website** (domain) rules requires Accessibility.

## Required checks

1. Open LinguaX permission status.
2. Open macOS **System Settings** and verify requested permissions are enabled.
3. Relaunch LinguaX after permission changes.

## macOS 27.3 and later {#macos-27-3}

macOS 27.3 splits the former **Device Control and Data Access** setting into **System & App Protection Override** and **Accessibility**. The new **Accessibility** list is reserved for assistive technologies such as screen readers, so LinguaX does not appear there. On macOS 27.3, the permission LinguaX calls Accessibility is granted in **System & App Protection Override**. See the [macOS 27.3 release notes](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes).

Permissions granted before you upgraded to macOS 27.3 remain in effect. If LinguaX already works, you do not need to change anything.

For a new installation, or when the permission is missing:

1. Open **System Settings → Privacy & Security → System & App Protection Override**.
2. Scroll down, click **+**, and select the installed **LinguaX.app** (usually in the Applications folder). macOS no longer shows a request prompt for this setting, and dragging the app into the list does not work.
3. Choose **Override System Protections**, not **Choose Apps**, and confirm the macOS prompts with your password.
4. Return to LinguaX. The permission status updates on its own; if a feature still does not respond, quit and reopen LinguaX.

If you added LinguaX with **Choose Apps**, click **ⓘ** next to LinguaX and turn on **Control Your Entire Mac and All Apps**.

**Why LinguaX needs full access:** mouse gestures, button mappings, smooth scrolling, and mapped shortcuts handle mouse and keyboard events system-wide, in whichever app is in front. A grant limited to chosen apps does not cover these system-wide events, so the features stop working even though LinguaX appears in the list.

Also note:

- While LinguaX uses this permission, macOS may show a blue indicator in the menu bar. This is expected.
- **Input Monitoring** is still a separate permission. LinguaX does not need **Full Disk Access**; do not grant it to fix a mouse, browser-context, or input-source issue.
- Apple's beta release notes list a known issue where apps using System & App Protection Override can have trouble interacting with Safari and other WebKit apps. If website rules misbehave only in Safari on macOS 27.3, test another supported browser and check for macOS updates.

Browser and script actions can also have separate Automation prompts for the target app. For background on the change, see the [macOS 27.3 permissions blog post](/blog/macos-27-3-permissions-linguax).

```mermaid
flowchart TD
    S([Which feature stopped working?]) --> AS[App-level input switch]
    S --> DS[Domain rules<br/>reads browser URL]
    S --> MS[Mouse smoothing / mapping]
    S --> SC[Script action]
    AS --> OK1[Needs no extra permission —<br/>check the rule itself]
    DS --> N2{Accessibility granted?}
    N2 -- No --> R1[Grant Accessibility, relaunch]
    N2 -- Yes --> OK2[Check browser support<br/>Firefox is not supported]
    MS --> N3{Accessibility +<br/>Input Monitoring granted?}
    N3 -- Missing one --> R2[Grant both, relaunch]
    N3 -- Both --> OK3[Check mapping / conflicts]
    SC --> N4{Automation prompt<br/>approved for target app?}
    N4 -- No --> R3[Re-run the action,<br/>approve the prompt]
    N4 -- Yes --> OK4[Check the script itself]
```

## About script action prompts

When script actions control apps (for example System Events or Finder), macOS may ask for Automation permission.

Approve these prompts to enable those actions.

## Recovery flow

1. Quit LinguaX.
2. Reopen LinguaX.
3. Re-grant missing permissions.
4. Test one app rule.
5. Test one domain rule.
6. If using script actions, run one template script again.

## Post-update note

Recent versions include storage architecture upgrades. On first launch after upgrade, migration may take extra time before all features behave normally.

## Related docs

- [First Run](/docs/getting-started/first-run)
- [Mouse Issues](/docs/troubleshooting/mouse-issues)
- [Common Issues](/docs/troubleshooting/common-issues)
- [Shortcut and Hotkeys](/docs/concepts/shortcut-and-hotkeys)
