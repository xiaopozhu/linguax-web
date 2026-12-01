---
title: Auto Switch Input Source by App and Domain
sidebar_label: Auto-switch recipe
description: "Step-by-step recipe to auto-switch macOS input source by app and website domain with LinguaX — supports Safari, Chrome, Edge, Brave, Opera, and Arc."
image: /img/linguax-input-method-app-mapping.png
keywords:
  - auto switch input source by app mac
  - auto switch input source by website domain mac
  - macos app and domain input method rules
  - bilingual workflow input switching mac
  - automatic input method switching mac
---

# Auto Switch Input Source by App and Domain on Mac

macOS remembers one global input source (or at best per-document) — it cannot automatically switch to `ABC` in your code editor, switch to Pinyin or Japanese in your chat app, and switch per website tab inside your browser.

LinguaX's **Input Sources** module handles both **per-app** and **per-website-domain** switching natively in a ~10 MB macOS app, alongside independent Mouse, Keyboard, and AIx workspaces.

## The three-rule recipe (ready in 2 minutes)

Rather than building a giant rule list upfront, prove the workflow with three rules:

1. **Install LinguaX** and open **General → Permissions**.
   - **App Rules** work immediately with no extra permission.
   - **Web Rules** require **Accessibility** permission (on macOS 27.3+, grant **Override System Protections** in **System & App Protection Override** — see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3)).
2. Open **Input Sources** in the left sidebar, turn on **Automatic Switching** in **Source Settings**, and set **Default Source** (for example `ABC`).
3. Add **two App Rules** under **App Rules → + Add**:
   - Your IDE or terminal (for example `Cursor` or `Ghostty`) → `ABC`
   - Your primary chat app (for example `WeChat` or `DingTalk`) → your IME
4. Add **one Web Rule** under **Web Rules → + Add**:
   - Enter a domain you visit daily (for example `github.com` → `ABC`, or a local-language portal → your IME). No browser selection is needed — Web Rules automatically apply across **Safari, Chrome, Edge, Brave, Opera, and Arc**.
5. Switch in your normal order: Editor → Browser tab A → Browser tab B → Chat app. Every transition should land on the right layout automatically.

## Priority and matching rules to remember

- **Priority order:** **Web Rule > App Rule > Default Source**.
- **Domain matching:** Leading `www.` is ignored; exact host matches win first, then parent-domain fallback applies (`mail.google.com` matches a `google.com` rule).
- **Browser caveat:** **Firefox does not support Web Rules** because macOS cannot read its active tab URL (App Rules still work for Firefox as a whole).
- **Privacy & sync:** Input-source switching runs locally on your Mac with no account and no behavioral telemetry; optional iCloud sync keeps your rules in sync across your Macs.

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits your workflow, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and automate input switching by app and domain free for 30 days.

## Related docs

- [Automatic Input Source Switching](/docs/input-source/auto-switch)
- [App & Website Rules](/docs/input-source/app-and-website-rules)
- [Multilingual Workflow](/docs/input-source/multilingual-workflow)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Setup for Developers](/docs/getting-started/setup-for-developers)
