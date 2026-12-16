---
title: App & Website Rules
description: "Configure App Rules, Web Rules, and direct Input Source Shortcuts in LinguaX — domain matching, priority examples, and troubleshooting."
image: /img/linguax-input-method-web-mapping.png
keywords:
  - input source rules mac
  - per app input method mac
  - browser domain input switching mac
  - linguax web rules
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# App & Website Rules

This reference walks through configuring **App Rules**, **Web Rules**, and **Direct Shortcuts** in **Input Sources**, with concrete domain-matching examples and troubleshooting checks.

## 1. Set your global Default Source

Before adding individual rules, open **Input Sources** and set **Source Settings → Default Source** on the right. Every app or website that does **not** match a specific rule automatically falls back to this layout — which keeps your rule list short and clean.

## 2. Configure App Rules

Use **App Rules** for native apps with one consistent language:

1. Select **App Rules** in the **Input Sources** sidebar.
2. Click **+ Add**, pick an application (for example `Ghostty`, `Cursor`, `Keynote`, or `DingTalk`), and assign its target input source.
3. Repeat for your top three to five daily apps.

**Good App Rule candidates:**
- Code editors & terminals (`Cursor`, `VS Code`, `Xcode`, `Ghostty`, `iTerm2`) → `ABC`
- Design tools (`Figma`, `Sketch`, `Blender`) → `ABC` (keeps single-key shortcuts reliable)
- Messaging apps (`WeChat`, `DingTalk`, `LINE`, `KakaoTalk`) → your primary language IME

## 3. Configure Web Rules

A single browser window often holds English docs, GitHub PRs, and local-language team tools side by side. **Web Rules** override your browser's App Rule per domain — across **Safari, Chrome, Edge, Brave, Opera, and Arc** automatically (no need to pick a browser per rule).

1. Select **Web Rules** in the **Input Sources** sidebar.
2. Click **+ Add**, enter the domain (for example `google.com` or `ones.trustasia.cn`), and select the target input source.
3. Switch between browser tabs to verify the layout follows immediately.

<ThemedImage
  alt={"LinguaX Input Sources Web Rules view showing domain-to-input-source rules alongside Source Settings"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-web-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-web-mapping-dark.png'),
  }}
  width="640"
/>

### How domain matching works (examples)

Matching strips leading `www.`, checks for an **exact host match** first, and then falls back to the **parent domain**:

| Rule configured | Active tab URL | Match? | Result |
| --- | --- | :---: | --- |
| `google.com` → `ABC` | `https://www.google.com/search?...` | Yes (strips `www.`) | `ABC` |
| `google.com` → `ABC` | `https://mail.google.com/mail/u/0/` | Yes (parent fallback) | `ABC` |
| `docs.google.com` → `Pinyin` + `google.com` → `ABC` | `https://docs.google.com/document/...` | Exact host wins | `Pinyin` |
| `github.com` → `ABC` | `https://github.com/org/repo` | Yes (exact) | `ABC` |
| *(no Web Rule)* | `https://example.org` in Chrome | Falls back to Chrome App Rule → Default Source | Fallback |

## 4. Add direct Shortcuts (manual jump without cycling)

Sometimes a single app or tab genuinely mixes two languages (for example, writing English emails in Gmail on Monday and Chinese emails on Tuesday). Instead of cycling blindly through macOS's `⌃ Space` input-source switcher:

1. Open **Input Sources → Shortcuts**.
2. Assign a dedicated hotkey to each input source you use (for example, one hotkey straight to `ABC`, another straight to `Pinyin` or `Japanese`).
3. Pressing the hotkey always lands deterministically on that exact layout.

## Troubleshooting rules that do not trigger

- **Web Rules not firing at all:** Confirm **Accessibility** is granted in **General → Permissions** (on macOS 27.3+, verify LinguaX has **Override System Protections** under **System & App Protection Override** — see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3)).
- **Using Firefox:** Firefox cannot expose active tab URLs for domain switching; Web Rules only work in Safari, Chrome, Edge, Brave, Opera, and Arc.
- **Misbehaving only in Safari on an early macOS 27.3 beta:** Update to the macOS 27.3 release, where Apple fixed the WebKit interaction issue — see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3).
- **Wrong layout on a subdomain:** Check whether a more specific exact-host rule is overriding a parent-domain rule, or whether there is a typo in the domain string (omit `https://` and paths).
- **Automatic Switching paused:** Check that **Source Settings → Automatic Switching** is enabled and the top-right **Pause** pill is not active.

## Related docs

- [Automatic Input Source Switching](/docs/input-source/auto-switch)
- [Rules and Priority](/docs/concepts/rules-and-priority)
- [Multilingual Workflow](/docs/input-source/multilingual-workflow)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
