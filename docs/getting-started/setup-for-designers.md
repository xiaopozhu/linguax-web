---
title: Setup for Designers
description: "Set up LinguaX for design work on macOS — canvas-friendly smooth scrolling, Pointer Speed & hardware DPI, zoom/pan mouse shortcuts, and input rules."
keywords:
  - mac mouse setup designers
  - design tool pointer settings mac
  - figma mouse mapping mac
  - macos mouse zoom pan shortcuts
---

# Setup for Designers

Design tools demand two things at once: fluid navigation through long feeds, boards, and specs — and rock-solid precision when nudging pixels, zooming canvases, or hitting single-key tool shortcuts. This blueprint configures LinguaX for Figma, Sketch, Illustrator, Photoshop, and Blender workflows.

## Recommended blueprint at a glance

Start with pointer precision and canvas controls before locking down ASCII input sources for single-key shortcuts:

```mermaid
flowchart TD
    S([Designer workflow]) --> M[1. Mouse: Pointer Speed + Hardware DPI<br/>+ Smooth Scroll with modifier zoom bypass / per-app off]
    M --> G[2. Canvas Controls: Trackpad Zoom, Horizontal Scroll,<br/>App-Scoped shortcuts for Figma / Illustrator]
    G --> I[3. Input Sources: ASCII in design tools so single-key<br/>shortcuts V / R / T / A never break]
    I --> V[4. Verify zoom, pan, Space switching, and shortcuts]
```

## 1. Dial in Pointer Speed, DPI, and canvas scrolling

Open **Mouse** in the left sidebar:

1. **Pointer Speed & Hardware DPI:** Under **Pointer & Scroll → DEVICE**, adjust **Pointer Speed** for your primary mouse (persisted per device). If you use a compatible Logitech mouse (such as MX Master 3S / 4 or Lift), also set its **DPI** slider to a comfortable baseline for large external displays. Note that Pointer Speed adjusts macOS's tracking response rather than toggling macOS's native acceleration curve — on macOS 14+, you can pair it with macOS's own **System Settings → Mouse → Advanced → Pointer Acceleration** toggle if you prefer linear tracking.
2. **Smooth Scroll on canvases:** Turn on **SMOOTH SCROLL → Enabled** for smooth reading in browsers, Finder, and layer panels.
   - **Automatic modifier bypass:** Holding any modifier key (`⌘`, `⌥`, `⌃`, `⇧`, or `Fn`) automatically pauses smooth scrolling, so `⌘ + Scroll` / `⌥ + Scroll` canvas zoom stays crisp and stepped without overshoot.
   - **Per-app override when needed:** If a specific app (such as a 3D viewport or vector canvas) feels better with raw wheel input at all times, select that app in **APP SCOPE** and toggle **Smooth Scroll** off for that app only.

## 2. Map canvas-friendly mouse actions

Select your design tool in **APP SCOPE** when you want app-specific shortcuts, and keep navigation bindings under **Global**:

| Slot & Gesture | Scope | Recommended Action | Why it helps |
| --- | --- | --- | --- |
| `S1 · Click` / `S2 · Click` | Global | **Back** / **Forward** | Jump across browser references, design systems, and Finder |
| `T · Drag Left / Right` | Global | **Switch Space Left / Right** | Flip between your canvas Space and reference / Slack Space |
| `M` or `S2` + wheel | Global / Design app | **Gestures & Scrolling → Trackpad Zoom** | Hold the mapped button and roll the wheel for smooth pinch-style zoom |
| `WL / WR` (or thumb wheel) | Global | Horizontal scroll (unmapped default) or **Scroll Left / Right** | Pan horizontally across wide timelines, frames, and artboards |
| `S1 · Click` / `S2 · Click` | Figma / Sketch (App Scope) | Recorded shortcuts (`⇧1` Zoom to Fit, `⇧2` Zoom to Selection, or `⌘\` Toggle UI) | Keep your left hand free while reviewing frames |
| `S2 · Long Press` (0.5s) | Global | **Screenshot & Recording → Capture Selection to Clipboard** | Grab visual references straight into your canvas |

:::tip Side-button scrolling on compatible Logitech mice
On compatible Logitech mice such as **Logi Lift** (which have no thumb wheel), you can hold a configured side button and scroll the wheel for smooth horizontal scrolling or zoom.
:::

## 3. Keep design-tool hotkeys from breaking with Input Sources

Single-key tool shortcuts in Figma, Illustrator, Photoshop, and Blender (`V`, `R`, `T`, `F`, `A`, `Space`) break immediately if your keyboard is stuck in a CJK or non-ASCII input method.

Open **Input Sources**, turn on **Automatic Switching**, and add these rules:

- **App Rules:**
  - `Figma` / `Sketch` / `Adobe Illustrator` / `Adobe Photoshop` / `Blender` → `ABC` (ASCII)
  - Your team chat app (`Slack`, `WeChat`, `DingTalk`, `Messages`) → your primary communication language
- **Web Rules** (Safari, Chrome, Edge, Brave, Opera, and Arc — not Firefox):
  - `figma.com` → `ABC` (so browser-based Figma keeps single-key shortcuts reliable too)
  - Review boards, design wikis, or local feedback tools → your team's writing language

## 4. Optional: AIx for microcopy and stakeholder notes

When writing UX copy, design rationale, or bilingual critique notes, open **AIx → Actions** and pin **Simplify**, **Polish**, and **Translate** to your quick menu. You can exclude canvas apps in **AIx → Service** if you only want the selection menu inside docs, browsers, and chat apps.

## Validation checklist

1. Hold `⌘` or `⌥` and zoom on your canvas to confirm smooth scrolling pauses cleanly.
2. Test horizontal panning (thumb wheel, wheel tilt, or side-button scroll) and Space switching.
3. Switch from a team chat app back into Figma and press `V` / `F` / `T` — confirm your input source switched to `ABC` automatically.

## Related docs

- [Smooth Scrolling](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [Pointer Speed & Hardware DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [App & Website Rules](/docs/input-source/app-and-website-rules)
- [AIx Text Actions](/docs/aix/overview)
