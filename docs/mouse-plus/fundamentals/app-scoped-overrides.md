---
title: App-Scoped Overrides
description: "Set per-app Smooth Scroll on/off and per-app mouse button gestures in LinguaX — plus the complete Global vs Per-Device vs Per-App scope matrix."
image: /img/linguax-mouse-settings.png
keywords:
  - per app mouse settings mac
  - app specific mouse mapping macos
  - per app smooth scrolling mac
  - mouse rules per application
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# App-Scoped Overrides

One mouse setup rarely fits every app. Smooth scrolling that feels effortless in Safari can feel imprecise in Xcode or a 3D viewport; side buttons that mean Back/Forward in a browser might be far more useful as Zoom-to-Fit and Toggle UI inside Figma.

**App-Scoped Overrides** let you keep a clean **Global** baseline and override only the specific apps that need different behavior.

## Scope matrix: Global vs Per-Device vs Per-App

Knowing which setting lives at which scope saves guesswork:

| Setting | Global | Per-Device | Per-App (`APP SCOPE`) |
| --- | :---: | :---: | :---: |
| **Smooth Scroll on/off** | Default | — | **Yes (override per app)** |
| **Button & gesture mappings** (`Click`, `Double-Click`, `Long Press`, `Modifier Hold`, 4-way `Drag`) | Default | — | **Yes (override per app)** |
| **Smooth Scroll sliders** (`Min Step`, `Speed Gain`, `Duration`) | **Global only** | — | — |
| **Reverse Vertical / Reverse Horizontal** | **Global only** | — | — |
| **Pointer Speed** | — | **Per device** | — |
| **Logitech Hardware DPI** | — | **Per device** | — |

```mermaid
flowchart TD
    E[Mouse event fires] --> F[Detect frontmost app bundle ID]
    F --> M{App-scoped override<br/>exists for this app?}
    M -- Yes --> AS[Apply app-scoped Smooth Scroll toggle<br/>and/or app-scoped button gestures]
    M -- No --> G[Apply Global baseline]
    AS --> D[Deliver to app]
    G --> D
```

<ThemedImage
  alt={"LinguaX Mouse workspace showing APP SCOPE bar with Global and individual app icons above the button gesture list"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse-settings.png'),
    dark: useBaseUrl('/img/linguax-mouse-settings-dark.png'),
  }}
  width="640"
/>

## How to add an app override

1. Open **Mouse** in the left sidebar and select your button slot on the mouse diagram.
2. In the middle column under **APP SCOPE**, click the icon of the app you want to customize (running apps appear automatically as they launch or quit).
3. Configure either or both:
   - **Smooth Scroll on/off:** Toggle **SMOOTH SCROLL → Enabled** on the right to disable or enable smoothing for that app only.
   - **Gestures:** Edit any gesture row (`Click`, `Double-Click`, `Long Press`, `Modifier Hold`, `Drag Up/Down/Left/Right`) for that app.
4. Leave every other app untouched — they continue inheriting your **Global** setup.

## High-value override ideas

| Target app | Suggested override | Why |
| --- | --- | --- |
| **Xcode / VS Code / Terminal** | Smooth Scroll **Off**; `S2 · Long Press` → **Open Terminal Here** | Crisp line-by-line code scrolling while browsers stay silky smooth |
| **Figma / Illustrator** | `S1 · Click` → `⇧1` (Zoom to Fit); `S2 · Click` → `⌘\` (Toggle UI) | Replaces browser Back/Forward with canvas-native controls |
| **Remote desktop / Games** (Parsec, Moonlight, Steam) | Smooth Scroll **Off**; clear custom side-button overrides | Passes raw wheel ticks and clean side buttons straight through |

Keep overrides small and intentional — two or three targeted overrides on top of a solid Global baseline are far easier to remember than dozens of competing rules.

## Related docs

- [Rules and Priority](/docs/concepts/rules-and-priority)
- [Smooth Scrolling](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [Gesture Mapping](/docs/mouse-plus/fundamentals/gesture-mapping)
- [Mouse Overview](/docs/mouse-plus/overview)
