---
title: "Push-to-Talk Voice Typing on Mac"
sidebar_label: Push-to-talk voice typing
description: "Turn a mouse side button into a macOS push-to-talk trigger with LinguaX Modifier Hold (Fn or L/R modifiers) for Dictation, Typeless, and Wispr Flow."
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - push to talk mac
  - push to talk voice typing mac
  - mouse button push to talk
  - hold fn key voice dictation mac
  - macos dictation hotkey mouse
  - voice input push to talk macos
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'Does this work with voice apps besides macOS Dictation?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Any voice tool that triggers on Fn (Globe) — including Typeless, Wispr Flow, superwhisper, MacWhisper, and macOS Dictation — works out of the box with Modifier Hold set to Fn. LinguaX Modifier Hold also supports separate Left/Right Command, Control, Shift, and Option keys for apps that bind a single modifier as their push-to-talk key.'}},
    {'@type': 'Question', name: 'Do I need a Logitech mouse?', acceptedAnswer: {'@type': 'Answer', text: 'No. Any USB or Bluetooth mouse with a spare side button works. Recognized models (23 in total, primarily Logitech MX Master, MX Anywhere, G502, M720, Lift, etc.) get interactive button diagrams, but Modifier Hold works across brands.'}},
    {'@type': 'Question', name: 'Do the mappings survive sleep/wake?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Bluetooth mice reconnect automatically after sleep and LinguaX refreshes input services on wake, so your push-to-talk button keeps working without relaunching.'}},
    {'@type': 'Question', name: 'What if my voice app uses a non-modifier shortcut like Option + Space?', acceptedAnswer: {'@type': 'Answer', text: 'Modifier Hold works with modifier keys (Fn and Left/Right Command, Control, Shift, Option). If your voice app requires a non-modifier combination (like Option + Space or Fn + Space), map a Click gesture to Keyboard Shortcut instead — note that Keyboard Shortcut sends a single trigger press (ideal for toggle-to-dictate mode), not a continuous hold.'}},
    {'@type': 'Question', name: 'How much does LinguaX cost?', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX includes a 30-day full-feature free trial with no account required, then a $9.9 one-time Lifetime purchase covering 3 devices (no subscription).'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to set up push-to-talk voice typing with a mouse button on macOS',
  description: 'Bind a mouse side button to Fn (Globe) with LinguaX Modifier Hold, then set your voice tool hotkey to Fn — press and hold to talk, release to stop.',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: 'Grant macOS permissions', text: 'Open LinguaX General → Permissions and confirm Accessibility and Input Monitoring are Granted.'},
    {'@type': 'HowToStep', name: 'Open Mouse and pick a spare button', text: 'Open Mouse in the left sidebar and select a side or thumb button you do not use for normal clicking or scrolling.'},
    {'@type': 'HowToStep', name: 'Assign Modifier Hold → Fn', text: 'Click the Modifier Hold gesture row, choose Fn from the dropdown, and click Save.'},
    {'@type': 'HowToStep', name: 'Match your voice tool hotkey', text: 'In your voice app (Typeless, Wispr Flow, superwhisper, MacWhisper) or macOS Dictation, set the trigger to Fn (Globe).'},
    {'@type': 'HowToStep', name: 'Test in a plain text field', text: 'Click into Notes or TextEdit, press and hold the mouse button to speak, and release to stop.'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Push-to-Talk Voice Typing on Mac

**Push-to-talk voice typing** feels effortless when your thumb holds a button to speak and releases to paste — no toggle state to forget, and no stretching across the keyboard for the **Fn (Globe)** key. LinguaX's **Modifier Hold** turns any spare mouse side button into a zero-latency physical push-to-talk switch.

## How Modifier Hold works

LinguaX does **not** record audio itself — it cleanly injects the exact macOS modifier key your voice app listens for:

- **Press and hold the mouse button** → LinguaX immediately holds **Fn (Globe)** down (zero delay).
- **Release the mouse button** → LinguaX releases **Fn (Globe)** immediately, and your voice app stops recording and inserts the text.

```mermaid
sequenceDiagram
    participant U as You
    participant M as Mouse side button
    participant L as LinguaX
    participant V as Voice app
    U->>M: Press and hold button
    M->>L: Button-down event
    L->>V: Hold Fn (Globe) modifier
    V->>V: Start recording
    Note over U,V: Speak while holding
    U->>M: Release button
    M->>L: Button-up event
    L->>V: Release Fn (Globe) modifier
    V->>V: Stop & insert text
```

## Setup steps

1. Open **General → Permissions** and confirm **Accessibility** and **Input Monitoring** both show **Granted** (on macOS 27.3+, see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3)).
2. Open **Mouse** in the left sidebar and click a spare side or thumb button (such as `S1`, `S2`, or `T`).
3. Click the **Modifier Hold** row under **BUTTON PRESS**.
4. Choose **Fn** from the **ACTION** dropdown and click **Save**.

<ThemedImage
  alt={"LinguaX Mouse workspace showing Side 1 Modifier Hold action selector with Fn and Left/Right Command, Control, Shift, and Option options"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note Exclusive per button
**Modifier Hold** takes exclusive ownership of that button so press-and-release timing has zero latency. Saving it replaces any other gestures previously bound to that button.
:::

## Configure your voice tool to match

For voice typing tutorials, **Fn (Globe)** is the recommended choice because it avoids colliding with normal typing shortcuts:

- **Typeless:** Uses **Fn** by default — see [Trigger Typeless with a Mouse Button](/docs/push-to-talk/typeless-mouse-button-mac).
- **Wispr Flow / superwhisper / MacWhisper:** Set the hold-to-talk key to **Fn (Globe)** (or, if you prefer a dedicated modifier such as **Right Option**, pick the matching Left/Right modifier in LinguaX's Modifier Hold dropdown). See [Wispr Flow & superwhisper Hotkeys](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac).
- **Built-in macOS Dictation:** Toggle-based rather than press-and-hold — see [Trigger macOS Dictation with a Mouse Button](/docs/mouse-plus/recipes/macos-dictation-mouse-button).

:::tip Stop macOS from hijacking the Globe key
If pressing Fn opens the Emoji Picker or switches your input source instead of triggering your voice app, open **System Settings → Keyboard** and set **Press 🌐 key to** → **Do Nothing**.
:::

## Troubleshooting quick checks

- **Button does not trigger voice recording:** Confirm both **Accessibility** and **Input Monitoring** are **Granted** in **General → Permissions**, and verify the button fires in **Mouse → Test Gestures**.
- **Works in Notes but not in another app:** Make sure your voice app has its own **Microphone** and **Accessibility / Input Monitoring** permissions granted.
- **Old action fires instead:** Check whether another mouse utility (Logi Options+, BetterMouse, Karabiner) is intercepting the same button — see [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools).

## Frequently asked questions

### Does this work with voice apps besides macOS Dictation?

Yes. Any voice tool that triggers on **Fn (Globe)** — Typeless, Wispr Flow, superwhisper, MacWhisper, or macOS Dictation — works out of the box. LinguaX's Modifier Hold also supports separate Left/Right Command, Control, Shift, and Option keys for apps configured with a single modifier trigger.

### What if my voice app uses a non-modifier shortcut like Option + Space?

**Modifier Hold** supports modifier keys (`Fn` and Left/Right `⌘ ⌥ ⌃ ⇧`), not letter or Space keys. For a multi-key shortcut like `⌥ + Space` or `Fn + Space`, bind a normal **Click** gesture to **Keyboard Shortcut** — this sends a crisp trigger press suited to **toggle** mode (click once to start, click again to stop), rather than continuous hold.

### Do I need a Logitech mouse?

No. Any USB or Bluetooth mouse with a spare side button works.

### Do the mappings survive sleep/wake?

Yes. Bluetooth devices and LinguaX input services recover automatically after sleep without relaunching.

### How much does LinguaX cost?

LinguaX includes a **30-day full-feature free trial** with no account required, then a **$9.9 one-time Lifetime purchase covering 3 devices** (no subscription).

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits your workflow, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and set up mouse-button push-to-talk free for 30 days.

## Related docs

- [Trigger Typeless with a Mouse Button](/docs/push-to-talk/typeless-mouse-button-mac)
- [Best Push-to-Talk Apps for Mac](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Wispr Flow & superwhisper Hotkeys on Mac](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [Trigger macOS Dictation with a Mouse Button](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
- Related blog: [Push-to-Talk on Mac With a Mouse Button](/blog/push-to-talk-on-mac-with-a-mouse)
