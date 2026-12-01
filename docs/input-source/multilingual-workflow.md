---
title: Multilingual Workflow
description: "Practical bilingual and trilingual macOS workflows combining LinguaX Input Sources, direct shortcuts, and AIx Translate / Polish without layout friction."
keywords:
  - multilingual mac workflow
  - bilingual input switching macos
  - cjk english mac keyboard setup
  - input source automation mac
---

# Multilingual Workflow

If you code or read in English while messaging, documenting, or writing in Chinese, Japanese, or Korean, the biggest productivity drain is not typing — it is **recovering from typing the first word in the wrong input source**. This guide shows how to design a calm, low-maintenance multilingual setup that stays predictable all day.

## The core principle: let your Default Source do 80% of the work

The most common mistake is creating 40+ rules on day one. Instead, set **Input Sources → Source Settings → Default Source** to whichever layout you type in most often (for most technical bilingual users, **`ABC`**), and add rules **only for exceptions**.

That immediately cuts your rule list in half and makes every transition easy to predict.

## Two battle-tested templates

### Template A: Bilingual developer (English + Chinese / Japanese / Korean)

- **Default Source:** `ABC`
- **App Rules (only the exceptions + safety locks):**
  - `WeChat` / `DingTalk` / `Feishu` / `LINE` → Your primary CJK IME
  - `Notes` / `Notion` / `WPS Office` → Your primary CJK IME
  - `Cursor` / `VS Code` / `Xcode` / `Ghostty` / `Terminal` → `ABC` *(explicitly locked even if you ever change Default Source)*
- **Web Rules (overrides inside your browser):**
  - `github.com`, `stackoverflow.com`, `developer.apple.com`, `localhost` → `ABC`
  - Team issue tracker, domestic docs, or local forums → Your primary CJK IME
- **Direct Shortcuts (`Input Sources → Shortcuts`):**
  - One shortcut straight to `ABC`, one straight to your CJK IME — for mixed-language Slack channels or bilingual Google Docs where you intentionally switch mid-paragraph.

### Template B: Bilingual writer, PM, or designer

- **Default Source:** Your primary writing IME (or `ABC` if most tools are English-first)
- **App Rules:**
  - `Figma` / `Sketch` / `Linear` / `Terminal` → `ABC` *(protects single-key shortcuts like `V`, `F`, `T`, `C`)*
  - `Mail` / `Slack` / `WeChat` / `Pages` → Your primary communication language
- **Web Rules:**
  - `figma.com`, `linear.app`, `github.com` → `ABC`
  - Specific client portals or regional platforms → Target client language
- **Pair with AIx:** Pin **Translate** (set to **Automatic**) and **Polish** in **AIx → Actions** so you can read a foreign-language thread or clean up a rough English reply directly from selected text without switching windows.

## Handling mixed-language apps cleanly

Some apps — like Slack, Mail, or Notion — genuinely host conversations in two languages. Do not fight them with conflicting rules:

1. Give the app **one predictable default** (the language you use in it 70%+ of the time).
2. Use **Input Sources → Shortcuts** to jump straight to the secondary layout whenever you open a thread in the other language. Deterministic shortcuts beat cycling `⌃ Space` because you never have to glance at the menu bar to check which input source landed.

## Keeping your setup clean over time

- **Prefer parent domains when possible:** One `google.com` rule covers `mail.google.com`, `calendar.google.com`, and `drive.google.com` automatically; add a subdomain rule like `docs.google.com` only when that subdomain needs a different language.
- **Avoid duplicate or stale domains:** If a project portal is retired, delete its Web Rule so your list stays scannable.
- **Sync across Macs automatically:** Sign in to the same iCloud account and LinguaX syncs your App Rules and Web Rules across your work and personal Macs automatically.

## Related docs

- [Automatic Input Source Switching](/docs/input-source/auto-switch)
- [App & Website Rules](/docs/input-source/app-and-website-rules)
- [AIx Text Actions](/docs/aix/overview)
- [Setup for Developers](/docs/getting-started/setup-for-developers)
- [Backup, Sync & Restore](/docs/reference/backup-and-restore)
