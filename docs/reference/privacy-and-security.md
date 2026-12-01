---
title: Privacy and Security
description: "LinguaX privacy & security on macOS — local mouse/keyboard/IME processing, AIx consent and Keychain storage, optional iCloud sync, and safe diagnostics."
keywords:
  - linguax privacy
  - linguax telemetry
  - mac mouse app privacy
  - linguax aix data privacy
---

# Privacy and Security

Because LinguaX handles mouse events, global shortcuts, active browser URLs, and optional AI text actions, you deserve exact answers about what stays on your Mac and when anything touches the network.

## Data flow at a glance

| Feature / Component | Where it runs | Network used? | Stored data |
| --- | --- | :---: | --- |
| **Mouse** (Smooth Scroll, buttons, gestures, Pointer Speed, HID++ DPI/SmartShift) | **Locally on your Mac** | No | Local Core Data (optional iCloud sync) |
| **Keyboard** (Shortcuts, 9 Logitech consumer keys, AppleScript, Apple Shortcuts) | **Locally on your Mac** | No | Local Core Data (optional iCloud sync) |
| **Input Sources** (App Rules, Web Rules, Direct Shortcuts) | **Locally on your Mac** | No | Local Core Data (optional iCloud sync) |
| **iCloud Configuration Sync** *(optional)* | Apple iCloud (CloudKit) | Only when iCloud is enabled for LinguaX | Your rules, mappings, and device metadata in your private iCloud container |
| **App Downloads, Sparkle Updates & License Checks** | Ermulin Studio / Sparkle | Yes (periodic 24h license check & updates) | License email/token status — no behavioral telemetry |
| **AIx — LinguaX AI** *(optional)* | Sent through LinguaX to its AI provider | **Only** when you invoke an action + approve transfer | **Activity** keeps 7 days of local metadata only — never input or output text |
| **AIx — Your API** *(optional)* | Sent **directly** from your Mac to your endpoint | **Only** when you invoke an action + approve transfer | API key saved in **macOS Keychain**; 7 days of local metadata only |
| **Diagnostics Center Export** *(manual)* | Local file saved only when you click **Export Diagnostics** | Never auto-uploaded | App & device logs only — **no typed text or license contents** |

## No account, no behavioral telemetry

Core mouse enhancement, keyboard automation, and input-source switching require **no user account** and collect **no behavioral analytics or usage telemetry**.

- **Accessibility & Input Monitoring permissions** are used strictly to intercept mouse/shortcut events, read the front browser tab URL for Web Rules, and read user-selected text when you invoke AIx. LinguaX **never logs keystrokes** or uploads typing history.
- **Custom Scripts (AppleScript)** execute locally via macOS `NSAppleScript` and show a safety confirmation banner before running. macOS prompts separately for per-app **Automation** permission when a script controls Finder or System Events.

## AIx privacy safeguards

AIx is designed so text never leaves your Mac by accident:

1. **Explicit text-transfer consent per service:** Before AIx sends any request, you must review the destination in **AIx → Service** and approve transfer. Switching to a different service without consent — or withdrawing consent — automatically disables the selection menu.
2. **No silent selection uploads or clipboard watching:** AIx reads selected text only via macOS Accessibility or authorized browser access when you choose an action — it does **not** monitor your clipboard history or auto-upload selections.
3. **App exclusions:** Exclude sensitive apps (such as password managers or terminals) in **AIx → Service** so the selection menu never appears there.
4. **macOS Keychain for Your API:** When using **Your API**, requests go directly from your Mac to your configured endpoint, and your API key is stored in **macOS Keychain** rather than plain text.
5. **7-day metadata-only Activity & ephemeral Quick Test:** **AIx → Activity** keeps only action metadata locally for **7 days** (never input selections or generated output). **Quick Test** on **AIx → Overview** does not save test text.

## Legal terms and policies

- [Privacy Policy](/terms/privacy-policy/)
- [Terms of Service](/terms/service-agreement/)
- [AIx Service Addendum](/terms/aix-service-addendum/)

## Related docs

- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)
- [AIx Text Actions](/docs/aix/overview)
- [General FAQ](/docs/reference/faq-general)
