---
title: Automatic Input Source Switching
description: "Keep your macOS keyboard layout aligned with the active app or browser domain using LinguaX Input Sources — overview, browser support, and permissions."
image: /img/linguax-input-method-app-mapping.png
keywords:
  - auto switch input source mac
  - automatic input method switching macos
  - input source per app mac
  - macos input source switcher
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Automatic Input Source Switching

If you write in more than one language on macOS, switching windows constantly breaks your rhythm — you jump into a terminal still in Pinyin or Hiragana, or open team chat stuck in ASCII. LinguaX's **Input Sources** workspace keeps your active keyboard layout aligned with the app or website in front of you automatically.

Input Sources is an independent core module in LinguaX — you can use it alongside Mouse, Keyboard, and AIx, or completely on its own.

## Inside the Input Sources workspace

Open **Input Sources** (the `AI` icon in the left sidebar):

| View | What it controls |
| --- | --- |
| **Overview** | Active input sources installed on your Mac and live switching status. |
| **Shortcuts** | Direct global hotkeys to jump straight to a specific input source (no cycling). |
| **App Rules** | Automatic input source whenever a chosen macOS app comes to the foreground. |
| **Web Rules** | Automatic input source by website domain inside supported browsers. |
| **Source Settings** *(right column)* | Master **Automatic Switching** toggle and global **Default Source** fallback. |

<ThemedImage
  alt={"LinguaX Input Sources workspace showing App Rules and Source Settings with Automatic Switching and Default Source"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

## How LinguaX chooses the active input source

Every time the frontmost app or active browser tab changes, LinguaX resolves the target input source in strict specificity order — **Web Rule > App Rule > Default Source**:

```mermaid
flowchart TD
    T([App or browser tab changes]) --> B{Supported browser?<br/>Safari · Chrome · Edge · Brave · Opera · Arc}
    B -- Yes --> D{Exact host matches<br/>a Web Rule?}
    D -- Yes --> DR[Apply Web Rule]
    D -- No --> DP{Parent domain matches?<br/>e.g. mail.google.com → google.com}
    DP -- Yes --> DR
    DP -- No --> A{App Rule exists?}
    B -- No --> A
    A -- Yes --> AR[Apply App Rule]
    A -- No --> G[Apply Default Source]
    DR --> S[Switch input source]
    AR --> S
    G --> S
```

- **Subdomain fallback:** Domain matching strips leading `www.`, checks the exact host first, and falls back to the parent domain (`mail.google.com` → `google.com`).
- **Fast tab switching:** Safari uses tab-aware switching, and Chromium-based browsers (Chrome, Edge, Brave, Opera, Arc) react via event-driven updates rather than polling.

## Browser support and permissions

| Switching type | Permission required | Supported scope |
| --- | --- | --- |
| **App Rules** | None (works without Accessibility) | Any macOS app |
| **Web Rules** | **Accessibility** (on macOS 27.3+, **System & App Protection Override → Override System Protections**) | **Safari, Chrome, Edge, Brave, Opera, Arc** |
| **Direct Shortcuts** | **Input Monitoring** (for global shortcut capture) | System-wide |

:::note Firefox limitation
**Firefox does not support Web Rules** because Firefox does not expose the active tab URL to macOS Accessibility/automation APIs. App-level rules still work for Firefox as a whole.
:::

## Quick start in two minutes

1. Open **Input Sources** and confirm **Automatic Switching** is turned on under **Source Settings**.
2. Choose your **Default Source** (most bilingual users pick `ABC` or their primary ASCII keyboard).
3. Start small: add **two App Rules** (for example, your code editor and your chat app) and **one Web Rule**, then switch between them to confirm everything feels effortless before expanding.

## Related docs

- [App & Website Rules](/docs/input-source/app-and-website-rules) — step-by-step configuration, Web Rules, and direct Shortcuts
- [Multilingual Workflow](/docs/input-source/multilingual-workflow) — real-world CJK / English developer and writer patterns
- [Auto Switch Input Source by App and Domain](/docs/input-source/auto-switch-input-source-app-domain-mac) — end-to-end bilingual recipe
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos) — Accessibility and macOS 27.3 setup
