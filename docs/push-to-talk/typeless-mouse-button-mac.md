---
title: "Trigger Typeless with a Mouse Button on Mac"
sidebar_label: Typeless mouse trigger
description: "Use a mouse side button as your Typeless push-to-talk trigger on macOS via LinguaX Modifier Hold (Fn) — hold to speak, release to insert text."
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - typeless mouse trigger
  - typeless mouse button
  - typeless hotkey mac
  - typeless push to talk
  - trigger typeless with mouse
  - typeless fn key mouse button
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: 'Can I trigger Typeless with a mouse button?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. Typeless uses the Fn (Globe) key as its default hold-to-talk hotkey. LinguaX Modifier Hold lets a mouse side button hold Fn for as long as you press it, so holding the mouse button starts Typeless dictation and releasing it inserts the text.'}},
    {'@type': 'Question', name: 'Why does Typeless stop working when I press Fn?', acceptedAnswer: {'@type': 'Answer', text: 'macOS claims the Globe/Fn key by default (Show Emoji & Symbols or Change Input Source). Open System Settings → Keyboard and set "Press Globe/Fn key to" to Do Nothing so Typeless receives the key cleanly.'}},
    {'@type': 'Question', name: 'Does this work with Typeless hands-free mode?', acceptedAnswer: {'@type': 'Answer', text: 'Yes. If you prefer toggle-style dictation, bind a Click gesture to Typeless hands-free shortcut (Fn + Space by default) using LinguaX Keyboard Shortcut action instead of Modifier Hold.'}},
    {'@type': 'Question', name: 'Do I need a Logitech mouse?', acceptedAnswer: {'@type': 'Answer', text: 'No. Any USB or Bluetooth mouse with a spare side button works. Recognized Logitech models add interactive diagrams, but Modifier Hold works across brands.'}},
    {'@type': 'Question', name: 'How much does LinguaX cost?', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX includes a 30-day full-feature free trial with no account required, then a $9.9 one-time Lifetime purchase covering 3 devices (no subscription).'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to trigger Typeless dictation with a mouse button on macOS',
  description: 'Bind a mouse side button to hold Fn (Globe) with LinguaX Modifier Hold so press-and-hold on the mouse drives Typeless dictation.',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: 'Stop macOS from claiming the Globe key', text: 'Open System Settings → Keyboard and set "Press Globe/Fn key to" to Do Nothing.'},
    {'@type': 'HowToStep', name: 'Keep Fn in Typeless', text: 'In Typeless → Settings → Shortcuts, keep the default Fn hold-to-talk hotkey.'},
    {'@type': 'HowToStep', name: 'Grant LinguaX permissions and open Mouse', text: 'Confirm Accessibility and Input Monitoring are Granted in General → Permissions, then open Mouse in the left sidebar.'},
    {'@type': 'HowToStep', name: 'Bind Modifier Hold → Fn on a side button', text: 'Select a spare side or thumb button, click Modifier Hold, choose Fn, and click Save.'},
    {'@type': 'HowToStep', name: 'Test in a plain text field', text: 'Click into Notes or TextEdit, press and hold the mouse button, speak, and release — Typeless inserts the text.'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Trigger Typeless with a Mouse Button on Mac

**Typeless** defaults to holding the **Fn (Globe) key** for push-to-talk dictation — but `Fn` is awkward to reach mid-task, and many external keyboards and macro tools cannot even emit a real macOS `Fn` flag. LinguaX's **Modifier Hold** puts that real `Fn` hold straight onto a mouse side button: hold to speak, release to insert text.

## Setup in four quick steps

### 1. Stop macOS from claiming the Globe key

By default, macOS intercepts the Globe/Fn key for **Show Emoji & Symbols** or **Change Input Source**, preventing Typeless from seeing it reliably:

1. Open **System Settings → Keyboard**.
2. Find **Press 🌐/Fn key to**.
3. Set it to **Do Nothing**.

### 2. Confirm Typeless uses Fn

In **Typeless → Settings → Shortcuts**, keep the default **Fn** hold-to-talk hotkey. *(If you later rebind Typeless to a left/right modifier such as Right Option, LinguaX's Modifier Hold supports those too.)*

### 3. Bind the mouse button in LinguaX

1. Confirm **Accessibility** and **Input Monitoring** show **Granted** in **General → Permissions** (see [macOS 27.3 notes](/docs/troubleshooting/permissions-on-macos#macos-27-3) if applicable).
2. Open **Mouse** in the left sidebar and select a spare side or thumb button (`S1`, `S2`, or `T`).
3. Click the **Modifier Hold** row under **BUTTON PRESS**.
4. Choose **Fn** from the **ACTION** dropdown and click **Save**.

<ThemedImage
  alt={"LinguaX Mouse workspace showing Modifier Hold action selector with Fn and Left/Right modifier options"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note Exclusive per button
**Modifier Hold** uses the button exclusively so hold-and-release timing has zero delay. Saving it replaces any previous gestures on that button.
:::

### 4. Test

Click into Notes or any text field, **press and hold** the mouse button, speak, and **release**. Typeless inserts the cleaned-up text at your cursor.

## Prefer toggle mode? Use Typeless hands-free mode

For longer passages where holding a button feels tiring, Typeless offers hands-free mode (**`Fn + Space`** by default — press once to start, press again to finish):

1. In LinguaX **Mouse**, select your chosen side button.
2. Click the **Click** row and choose **Keyboard Shortcut**.
3. Record **`Fn + Space`** (LinguaX's shortcut recorder natively captures `Fn` combinations) and click **Save**.

You can map other Typeless shortcuts the same way — such as **Translate** (`Fn + Left Shift`) or **Ask AI** (`⌘ + ⇧ + A`).

## Troubleshooting

- **Typeless does not start when holding the button:** Confirm macOS **Press 🌐/Fn key to** is set to **Do Nothing** (Step 1), confirm LinguaX has **Accessibility** and **Input Monitoring** granted, and test the button in **Mouse → Test Gestures**.
- **Dictation starts but text never inserts:** Check Typeless's own **Microphone** and **Accessibility / Input Monitoring** permissions in macOS System Settings.
- **Another mouse tool intercepts the button:** Check [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools) so only LinguaX handles that button.

## Frequently asked questions

### Can I trigger Typeless with a mouse button?

Yes. Typeless uses **Fn (Globe)** as its default hold-to-talk hotkey, and LinguaX's **Modifier Hold** holds the real `Fn` modifier for as long as you hold the mouse button.

### Why does Typeless stop working when I press Fn?

macOS claims the Globe key by default for Emoji or Input Source switching. Set **System Settings → Keyboard → Press 🌐/Fn key to** → **Do Nothing**.

### Does this work with Typeless hands-free mode?

Yes — bind a **Click** gesture to **Keyboard Shortcut** and record `Fn + Space`.

### Do I need a Logitech mouse?

No. Any USB or Bluetooth mouse with a spare side button works.

### How much does LinguaX cost?

LinguaX includes a **30-day full-feature free trial** with no account required, then a **$9.9 one-time Lifetime purchase covering 3 devices** (no subscription).

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits your workflow, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and put your Typeless trigger on a mouse button free for 30 days.

## Related docs

- [Push-to-Talk Voice Typing on Mac](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Wispr Flow & superwhisper Hotkeys on Mac](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [Best Push-to-Talk Apps for Mac](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Trigger macOS Dictation with a Mouse Button](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
