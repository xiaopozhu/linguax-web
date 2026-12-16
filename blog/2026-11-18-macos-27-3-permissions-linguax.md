---
slug: macos-27-3-permissions-linguax
title: "macOS 27.3 Beta Permissions: LinguaX Guide"
authors: [deepzz0]
tags: [macos, linguax, guide, tools]
keywords:
  - macOS 27.3 permissions
  - macOS 27.3 beta 2 Accessibility
  - System and App Protection Override Mac
  - LinguaX permissions macOS
  - Logi Options+ macOS 27.3
  - macOS Full Disk Access changes
description: "Apple changed how macOS 27.3 beta 2 grants app control. Here is what the change means for LinguaX, Logitech users, and permission troubleshooting."
image: /img/macos-27-3-permission-discussion.webp
---

macOS 27.3 beta 2 changes the way some of the most sensitive Mac permissions are presented. Apple is making app control more explicit, allowing users to limit access to specific apps or folders, and adding a visible indicator when an app controls another app.

The change is already showing up in real-world reports. The screenshot below comes from a community discussion about **Logi Options+ accessibility permissions not being recognized on macOS 27.3 beta 2**. A permission can appear enabled for the main app while macOS still blocks the background process that needs it.

<!-- truncate -->

:::note Updated December 16, 2026 — macOS 27.3 release (26C62)

macOS 27.3 shipped on December 14, 2026. The setup guidance below remains the same: add LinguaX in **System & App Protection Override** and choose **Override System Protections**, not **Choose Apps**. In the release build, Apple fixed the earlier beta issues affecting **Safari / WebKit** interactions and **CoreGraphics Live Activity** display, and added a per-app Live Activity toggle under **ⓘ** next to LinguaX if you want a quieter menu bar indicator. For the latest instructions, see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3).

:::

:::note Updated November 30, 2026

Based on reports from other Mac input utilities on macOS 27.3 beta 2, we changed our recommendation for LinguaX. Add LinguaX in **System & App Protection Override** and choose **Override System Protections**, not **Choose Apps**. A grant limited to chosen apps does not cover the system-wide mouse and keyboard events LinguaX handles. The steps are in [What this means for LinguaX](#what-this-means-for-linguax).

:::

![Community discussion about Logi Options+ permissions on macOS 27.3 beta 2](/img/macos-27-3-permission-discussion.webp)

*A community report showing the permission state and workaround discussion on macOS 27.3 beta 2.*

## What Apple changed in macOS 27.3 beta 2

Apple's [macOS 27.3 beta 2 release notes](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes) describe the change under Privacy & Security. The old **Device Control and Data Access** setting is split into **System & App Protection Override** and **Accessibility**.

The new flow can also grant a narrower scope. A user may select the specific apps an automation tool can control, or the folders an app can access, instead of giving it unrestricted access. macOS can also ask for approval every time an app needs access and show a menu bar indicator while one app controls another.

Apple says that permissions granted before macOS 27.3 remain in effect. New permission requests are where the new UI and narrower choices appear. Developers are expected to handle limited access gracefully during onboarding and in normal operation.

[MacRumors' report](https://www.macrumors.com/2026/11/16/macos-27-3-full-desk-access/) explains the change in practical terms: the update is motivated partly by the risk of AI agents receiving broad control, but the new permission model also affects ordinary automation, accessibility, mouse, keyboard, and productivity tools.

## How Logitech users restored Options+ permissions

On macOS 27.3 beta 2 with Options+ 2.9, one user found that the main app already had permission while macOS still blocked the Logitech background agent from sending keystrokes. A Logitech employee posted manual recovery steps, and several people in the thread, including the original poster, reported that the workaround worked. [Logitech employee reply](https://www.reddit.com/r/logitech/comments/1xyf2lk/comment/19st42oeluzid/) · [Community test on Options+ 2.9](https://www.reddit.com/r/logitech/comments/1xyf2lk/comment/19sswpxalzjuq/) · [Original poster's confirmation](https://www.reddit.com/r/logitech/comments/1xyf2lk/comment/19st7q63zen9h/)

1. Open **System Settings → Privacy & Security → System & App Protection Override** and click **+**.
2. In the file picker, press **Command-Shift-G** and enter `/Library/Application Support/Logitech.localized/LogiOptionsPlus/logioptionsplus_agent.app`. The main app and the agent can both appear as **Logi Options+.app**, so use the path to select the agent.
3. Review the access choices. The user who restored cross-app shortcuts chose **Override System Protections**, which grants the agent broad control of the Mac. After confirming the macOS prompts, they returned to Options+ and tested their mapping.

This is a manual recovery for Options+ on the beta. Check Logitech's release notes for any app update that addresses the issue. [Logi Options+ release notes](https://marketplace.logi.com/releasenotes/optionsplus/en)

## What this means for LinguaX

LinguaX uses two macOS permissions for its core workflows:

- **Accessibility** (granted in **System & App Protection Override** on macOS 27.3) supports the mouse event tap, smooth scrolling, pointer and keyboard actions, and browser context access used by website rules.
- **Input Monitoring** supports HID device management.

LinguaX does **not** require Full Disk Access. The macOS 27.3 Full Disk Access changes do not mean that LinguaX needs access to your entire disk, and granting it would be unnecessary for the features LinguaX provides.

On macOS 27.3, the new **Accessibility** list is reserved for assistive technologies such as screen readers, so LinguaX does not appear there. The permission LinguaX needs is granted in **System & App Protection Override**.

LinguaX needs **full** access in that setting. Mouse gestures, button mappings, smooth scrolling, and mapped shortcuts handle mouse and keyboard events system-wide, in whichever app is in front. With **Choose Apps**, macOS limits LinguaX to the selected apps and does not deliver those system-wide events, so the features stop working even though LinguaX appears in the list. Other Mac input utilities have reported the same behavior on beta 2.

## How to grant LinguaX permission on macOS 27.3

Apple says permissions granted before macOS 27.3 remain in effect. If LinguaX already works after upgrading, leave the existing grant in place. For a new installation, or when the permission is missing:

1. Open **System Settings → Privacy & Security → System & App Protection Override**.
2. Scroll down, click **+**, and select the installed **LinguaX.app**, usually in the Applications folder. LinguaX runs its mouse features and sends mapped keyboard shortcuts in a single app process, so there is no separate helper to add. macOS no longer shows a request prompt for this setting, and dragging the app into the list does not work.
3. Choose **Override System Protections**, not **Choose Apps**, and confirm the macOS prompts with your password.
4. Return to LinguaX and test the feature that failed. If it still does not respond, quit and reopen LinguaX.

If you already added LinguaX with **Choose Apps**, click **ⓘ** next to LinguaX and turn on **Control Your Entire Mac and All Apps**.

**Input Monitoring** is still a separate permission for HID device access. For a browser or AppleScript action, respond to any separate **Automation** prompt for the target app. While LinguaX uses System & App Protection Override, macOS may show a blue indicator in the menu bar; this is expected.

## What to expect next

macOS 27.3 beta 2 is still a moving target. Apple's release notes list a known issue where apps using the new System & App Protection Override can have trouble interacting with Safari and other WebKit apps. They also note that apps posting CoreGraphics input events may not display a live activity correctly, while Accessibility APIs and listening event taps are unaffected by that specific issue.

For now, grant LinguaX full access in **System & App Protection Override**, avoid Full Disk Access, and treat a successful permission toggle as only the first check. The useful test is whether the actual workflow works: a mouse mapping fires, smooth scrolling responds, and a browser URL can be read when a website rule needs it. If website rules misbehave only in Safari, the WebKit known issue above is a likely cause.

We will continue testing LinguaX against the beta permission flow and update the [macOS permissions guide](/docs/troubleshooting/permissions-on-macos) as Apple changes the UI or publishes the entitlement details mentioned in the release notes.
