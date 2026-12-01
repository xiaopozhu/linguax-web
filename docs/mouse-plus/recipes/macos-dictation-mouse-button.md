---
title: Trigger macOS Dictation with a Mouse Button
sidebar_label: macOS Dictation button
description: "Map a mouse button to Fn (Globe) via LinguaX Modifier Hold to trigger built-in macOS Dictation or push-to-talk in voice apps — native, any mouse brand."
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - macos dictation mouse button
  - start dictation mac mouse
  - globe key dictation mac
  - fn dictation shortcut mac
  - voice dictation mouse mac
  - dictation hotkey mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to trigger macOS Dictation from a mouse button',
  description: 'Map a mouse side button to Fn (Globe) using LinguaX Modifier Hold so you can trigger macOS Dictation or hold-to-talk voice apps from your mouse.',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: 'Open LinguaX Mouse workspace', text: 'Launch LinguaX, confirm Accessibility and Input Monitoring are granted, and open Mouse in the left sidebar.'},
    {'@type': 'HowToStep', name: 'Pick a dedicated side or thumb button', text: 'Select a button slot you do not need for other gestures, because Modifier Hold uses the button exclusively.'},
    {'@type': 'HowToStep', name: 'Bind Modifier Hold to Fn', text: 'Click the Modifier Hold gesture row, choose Fn from the dropdown, and click Save.'},
    {'@type': 'HowToStep', name: 'Configure macOS Dictation shortcut', text: 'Open System Settings → Keyboard → Dictation, enable Dictation, and select the Globe / Fn shortcut option (such as Press Globe Key Twice).'},
    {'@type': 'HowToStep', name: 'Test in a plain text field', text: 'Click into Notes or TextEdit and trigger Dictation with your mapped mouse button (double-tap for Press Globe Key Twice), or hold the button in a hold-to-talk app like Typeless.'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Trigger macOS Dictation with a Mouse Button

Reaching for the **Globe (`Fn`)** key mid-sentence breaks your posture and focus. Using LinguaX's **Modifier Hold**, you can turn any spare mouse side button or thumb button into a dedicated **Fn (Globe)** key — working seamlessly with both built-in **macOS Dictation** and dedicated hold-to-talk voice apps.

## Toggle Dictation vs Hold-to-Talk apps

Binding a mouse button to **Modifier Hold → Fn** injects the real macOS `Fn / Globe` modifier flag for the exact duration you hold the button:

```mermaid
flowchart TD
    P[Mouse button bound to<br/>Modifier Hold → Fn] --> T{Which voice tool?}
    T -- Built-in macOS Dictation<br/>toggle-based --> D1[Match your macOS Dictation shortcut<br/>e.g. double-tap button for Press Globe Twice]
    T -- Hold-to-talk voice app<br/>Typeless / Wispr Flow / superwhisper --> D2[Press & hold button to speak<br/>release button to stop immediately]
```

- **Built-in macOS Dictation** is **toggle-based**: depending on your macOS version, the Globe shortcut is typically **Press Globe Key Twice** (double-tap the mapped mouse button to start, press again to stop).
- **Hold-to-talk apps** (such as Typeless, Wispr Flow, or superwhisper) listen for a held modifier key: press and hold your mouse button while speaking, and recording stops the instant you release.

<ThemedImage
  alt={"LinguaX Mouse workspace showing Side 1 Modifier Hold action selector with Fn and Left/Right Command, Control, Shift, and Option choices"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

## Step 1: Map the mouse button in LinguaX

1. Confirm **Accessibility** and **Input Monitoring** are granted in **General → Permissions** (on macOS 27.3+, see [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3)).
2. Open **Mouse** in the left sidebar and click a spare button slot (such as `S1`, `S2`, or `T`).
3. Click the **Modifier Hold** row under **BUTTON PRESS**.
4. Select **Fn** from the **ACTION** dropdown and click **Save**.

:::note Exclusive per button
**Modifier Hold** uses the button exclusively so press-and-release timing has zero delay. Saving it replaces any other gestures previously assigned to that button.
:::

## Step 2: Enable macOS Dictation

1. Open **System Settings → Keyboard → Dictation** and toggle **Dictation** on.
2. Under **Shortcut**, choose the **Press 🌐 (Globe) Key Twice** option (or the matching Globe/Fn shortcut available on your macOS version).
3. Click into Notes or any text field, press your mapped mouse button to match that shortcut, speak, and press again to stop.

## Want true press-and-hold voice typing?

Built-in macOS Dictation only toggles on and off. If you want true **press-and-hold** voice typing — hold the side button while speaking, release to paste — pair LinguaX with a dedicated voice app:

- **Typeless (uses `Fn` by default):** Follow [Typeless Mouse Button Setup](/docs/push-to-talk/typeless-mouse-button-mac).
- **Wispr Flow / superwhisper (uses `Fn` or a left/right modifier like `Right Option`):** Because LinguaX's Modifier Hold also supports separate **Left / Right Command, Control, Shift, and Option**, you can match either `Fn` or your voice app's chosen modifier directly. See [Wispr Flow & superwhisper Hotkeys](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac).

## Troubleshooting quick checks

- **Button does nothing:** Confirm both **Accessibility** and **Input Monitoring** show **Granted** in **General → Permissions**, and test in **Mouse → Test Gestures**.
- **Globe key opens Emoji Picker instead of Dictation:** In **System Settings → Keyboard**, set **Press 🌐 key to** → **Do Nothing** so macOS does not hijack single Globe taps.
- **Another mouse tool intercepts the button:** Check [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools).

## Get started

LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

**[Download LinguaX](/download)** and trigger macOS Dictation from your mouse free for 30 days.

## Related docs

- [Push-to-Talk Voice Typing with a Mouse Button](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Typeless with a Mouse Side Button](/docs/push-to-talk/typeless-mouse-button-mac)
- [Best Push-to-Talk Apps for Mac](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Wispr Flow & superwhisper Hotkeys on Mac](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [Button & Side-Button Mapping](/docs/mouse-plus/fundamentals/button-mapping)
