---
title: Setup for Developers
description: "A practical developer setup for LinguaX on macOS — smooth scrolling, per-app overrides, Space & terminal mouse actions, coding IME rules, and AIx."
keywords:
  - mac mouse setup developers
  - input source switch ide mac
  - developer mouse mapping mac
  - macos coding mouse shortcuts
---

# Setup for Developers

Developers spend all day bouncing between an IDE, a terminal, a browser full of docs and PRs, and team chat. This blueprint configures LinguaX so navigation stays predictable, code editors keep crisp scrolling, and your keyboard never lands in the wrong input source inside a terminal.

## Recommended blueprint at a glance

This four-step progression covers mouse navigation, keyboard helpers, coding IME locks, and optional AIx actions:

```mermaid
flowchart TD
    S([Developer workflow]) --> M[1. Mouse: Smooth Scroll + per-app off in IDE/Terminal<br/>+ side buttons for Spaces, Back/Forward, Copy File Path]
    M --> K[2. Keyboard: Paste presets & AppleScript templates<br/>Copy Current Path / Clear Pasteboard]
    K --> I[3. Input Sources: ASCII in IDE & Terminal<br/>+ Browser domain rules for Docs / GitHub / Chat]
    I --> A[4. Optional AIx: Translate docs & Polish PR reviews]
```

## 1. Configure Mouse for code, diffs, and Spaces

Open **Mouse** in the left sidebar:

1. **Scrolling:** Enable **Smooth Scroll** under **Pointer & Scroll → SMOOTH SCROLL** for comfortable reading in browsers and docs. If you prefer crisp line-by-line scrolling in your IDE or terminal, select that app in **APP SCOPE** and toggle Smooth Scroll **off** for it while keeping global smoothing on everywhere else.
2. **Pointer Speed & Hardware DPI:** Tune **Pointer Speed** under **Pointer & Scroll → DEVICE** (saved per mouse). On compatible Logitech mice (including wired Logitech G models like G502 HERO), use the separate **DPI** slider right below it to match your display resolution.
3. **Side-button & gesture recipe:** Start with a minimal, high-frequency layout you can memorize in one afternoon:

| Slot & Gesture | Recommended Action | Why it pays off |
| --- | --- | --- |
| `S1 · Click` / `S2 · Click` | **Back** / **Forward** | Jump through browser docs, GitHub PRs, and IDE definition history |
| `S2 · Long Press` (0.5s) | **Developer → Copy File Path** or **Open Terminal Here** | Built-in developer presets with zero scripting required |
| `T · Drag Left / Right` (or `S1 · Drag`) | **Switch Space Left / Right** | Fluid macOS Space switching between IDE, terminal, and browser |
| `T · Click` (or `M · Click`) | **Mission Control** | Instant window overview across monitors |
| `WL / WR` (or thumb wheel) | Horizontal scroll (unmapped default) or **Scroll Left / Right** | Glide across wide code diffs, logs, and spreadsheet tables |
| `S1 · Modifier Hold` (optional) | **Fn** (for voice dictation) or **Left Command** | Push-to-talk for commit notes / AI prompts, or one-handed `⌘`-click |

Use **Test Gestures** on the left to confirm every binding before leaving the Mouse page.

## 2. Add two high-value Keyboard automations

Open **Keyboard** and click **+ Add** for tasks you repeat across every project:

- **Paste Preset Text:** Bind a shortcut to common snippets (staging URLs, SQL diagnostics, or boilerplate headers).
- **Custom Script (AppleScript):** Enable the built-in **Copy Current Path** or **Clear Pasteboard** templates under **Automation** (remember to approve the macOS **Automation** prompt for Finder/System Events on first run).
- **Standalone Delete (`⌫`) / Forward Delete (`⌦`):** Supported both as triggers and mapped outputs when customizing compact or 65% keyboards.

## 3. Lock down Input Sources for coding

If you work in English plus another language (Chinese, Japanese, Korean, etc.), open **Input Sources**:

1. Turn on **Automatic Switching** in **Source Settings** and set **Default Source** to `ABC` (or your primary ASCII layout).
2. Add **App Rules** for the apps you never want an IME active in — plus your chat apps:

| App | Input Source | Notes |
| --- | --- | --- |
| Cursor / VS Code / Xcode / JetBrains IDEs | `ABC` | Prevents accidental IME symbols in code and Vim modes |
| Ghostty / Terminal / iTerm2 / Warp | `ABC` | Keeps CLI commands clean every time you focus the terminal |
| WeChat / DingTalk / Slack / Messages | Your communication IME | Ready to reply immediately without toggling |

3. Add **Web Rules** for mixed-language browser tabs (works in Safari, Chrome, Edge, Brave, Opera, and Arc — **not Firefox**):

| Domain | Input Source | How matching behaves |
| --- | --- | --- |
| `github.com` | `ABC` | Exact match + subdomains like `gist.github.com` via parent-domain fallback |
| `localhost` | `ABC` | Keeps local dev previews in ASCII |
| Internal wiki / team issue tracker | Your team language | Overrides your browser's default App Rule automatically |

4. Optional: bind direct layout jumps in **Input Sources → Shortcuts** for the rare tab where you write in both languages.

## 4. Optional: pair AIx with PRs and docs

If you read foreign-language documentation or write English PR descriptions and issue updates, open **AIx → Actions** and pin **Translate** (set to **Automatic**) and **Polish** to the top of your quick menu. Exclude terminal apps in **AIx → Service** so selecting log lines never pops up the menu.

## Five-minute verification

1. Scroll a long webpage (smooth) and your IDE (crisp if overridden).
2. Trigger each mapped side button and verify Spaces switching and Back/Forward.
3. Bounce between IDE → browser doc tab → team chat app and confirm your input source follows every transition.

## Related docs

- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [Shortcuts & Hotkeys](/docs/concepts/shortcut-and-hotkeys)
- [AppleScript & Apple Shortcuts](/docs/keyboard/applescript-and-shortcuts)
- [App & Website Rules](/docs/input-source/app-and-website-rules)
- [AIx Text Actions](/docs/aix/overview)
