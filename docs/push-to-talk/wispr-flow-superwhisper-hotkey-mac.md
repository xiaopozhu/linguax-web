---
title: Wispr Flow & superwhisper Mouse Hotkeys on Mac
sidebar_label: Wispr Flow & superwhisper
image: /img/linguax-push-to-voice-fn-mapping.png
description: "Trigger Wispr Flow, superwhisper, or MacWhisper from a mouse side button on macOS using LinguaX Modifier Hold (Fn or Left/Right modifiers) or Keyboard Shortcut."
keywords:
  - push to talk hotkey mac
  - wispr flow hotkey mac
  - superwhisper hotkey mac
  - voice typing hotkey mac
  - mouse button voice typing mac
  - hold to talk shortcut mac
---

import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'Is Modifier Hold the same as Keyboard Shortcut?', acceptedAnswer: {'@type': 'Answer', text: 'No. Modifier Hold keeps Fn or a chosen Left/Right modifier pressed for the exact duration you hold the mouse button (true hold-to-talk). Keyboard Shortcut sends a recorded key combination once when the gesture fires (best for toggle mode).'}},
    {'@type': 'Question', name: 'Can I bind Right Option for Wispr Flow or superwhisper without breaking Left Option?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. LinguaX Modifier Hold exposes separate Left Option and Right Option (as well as Left/Right Command, Control, and Shift), so Left Option keeps its normal keyboard behavior.'}},
    {'@type': 'Question', name: 'Why is the mouse button not triggering my voice app?', acceptedAnswer: {'@type': 'Answer', text: 'Check that both Accessibility and Input Monitoring are Granted in General → Permissions, verify the button fires in Mouse → Test Gestures, and confirm no other mouse utility is grabbing the same button.'}}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
</Head>

# Wispr Flow & superwhisper Mouse Hotkeys on Mac

Wispr Flow, superwhisper, MacWhisper, and [Typeless](/docs/push-to-talk/typeless-mouse-button-mac) all shine when their trigger requires zero thought. LinguaX moves that trigger onto a **mouse side button** — supporting both **true press-and-hold** (via **Modifier Hold**) and **one-click toggle** (via **Keyboard Shortcut**).

## Choose the right trigger path

Pick the LinguaX action that matches the hotkey style configured in your voice app:

```mermaid
flowchart TD
    S([What hotkey does your voice app use?]) --> A{Single modifier key?<br/>Fn, or Left/Right ⌘ ⌥ ⌃ ⇧}
    A -- Yes --> O1[Option 1 — Modifier Hold<br/>True hold-to-talk: holds modifier while button is pressed]
    A -- No, multi-key combo<br/>e.g. ⌥ + Space --> O2[Option 2 — Click → Keyboard Shortcut<br/>Toggle mode: click once to start, click again to stop]
```

## Option 1: True hold-to-talk with Modifier Hold (recommended)

LinguaX's **Modifier Hold** supports **Fn (Globe)** as well as separate **Left / Right Command, Control, Shift, and Option** keys. That covers the most popular push-to-talk hotkeys in modern Mac voice apps:

- **Wispr Flow:** Commonly uses **Fn (Globe)** (recommended so it never conflicts with typing) or **Right Option** for hold-to-talk.
- **superwhisper:** Supports single-key hold triggers such as **Fn (Globe)** or **Right Option / Right Command** in its shortcut settings.

### Setup steps

1. Confirm **Accessibility** and **Input Monitoring** show **Granted** in **General → Permissions** (see [macOS 27.3 notes](/docs/troubleshooting/permissions-on-macos#macos-27-3) if needed).
2. In Wispr Flow or superwhisper, set your hold-to-talk key to **Fn (Globe)** (recommended for voice typing) — or to a dedicated single modifier such as **Right Option** — and test it once on the keyboard first.
3. In LinguaX, open **Mouse** in the left sidebar and click a spare side or thumb button (`S1`, `S2`, or `T`).
4. Click the **Modifier Hold** row under **BUTTON PRESS**, pick **Fn** (or the exact matching Left/Right modifier), and click **Save**.
5. Click into Notes, hold the mouse button while speaking, and release to stop and insert text.

:::note Exclusive per button & Globe key tip
- **Modifier Hold** owns the button exclusively (saving replaces previous gestures on that button) so press-and-release timing has zero delay.
- If you choose **Fn**, set **System Settings → Keyboard → Press 🌐/Fn key to** → **Do Nothing** so macOS does not open the Emoji Picker instead.
:::

## Option 2: Toggle mode with Keyboard Shortcut

If you prefer **toggle-to-dictate** for longer passages — or your superwhisper mode uses a multi-key combination like **`⌥ + Space`** — bind a normal Click gesture instead:

1. In your voice app, confirm a conflict-free toggle shortcut (avoid `⌘ + Space`, `⌘ + Tab`, or screenshot hotkeys).
2. In LinguaX **Mouse**, select your side button and click the **Click** row.
3. Choose **Keyboard Shortcut**, record the exact same combination, and click **Save**.
4. Click the mouse button once to start recording and a second time to stop.

## App-specific notes

### Wispr Flow
- Confirm Wispr Flow's push-to-talk trigger works on your keyboard before binding it to your mouse.
- Keep in mind Wispr Flow uses cloud AI transcription — pick it when speed and polished formatting matter most.

### superwhisper
- Configure your dictation mode (local Whisper model, formatting prompt, vocabulary) first, then assign its hold or toggle hotkey.
- Because superwhisper runs transcription on-device, it pairs naturally with LinguaX's local mouse engine for privacy-sensitive notes and code comments.

## Frequently asked questions

### Is Modifier Hold the same as Keyboard Shortcut?

No. **Modifier Hold** keeps `Fn` or a chosen Left/Right modifier pressed for the exact duration you hold the mouse button (true hold-to-talk). **Keyboard Shortcut** sends a recorded key combination once when the gesture fires (best for toggle mode).

### Can I bind Right Option for Wispr Flow or superwhisper without breaking Left Option?

Yes. LinguaX's **Modifier Hold** exposes separate **Left Option** and **Right Option** (as well as Left/Right Command, Control, and Shift), so Left Option keeps its normal keyboard behavior.

### Why is the mouse button not triggering my voice app?

Check that both **Accessibility** and **Input Monitoring** are **Granted** in **General → Permissions**, verify the button fires in **Mouse → Test Gestures**, and confirm no other mouse utility is grabbing the same button ([Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)).

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits your workflow, it is a **$9.9 one-time Lifetime purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and move your voice typing hotkey onto a mouse button free for 30 days.

## Related docs

- [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Trigger Typeless with a Mouse Button](/docs/push-to-talk/typeless-mouse-button-mac)
- [Best Push-to-Talk Apps for Mac](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Trigger macOS Dictation with a Mouse Button](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
