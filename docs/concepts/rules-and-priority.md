---
title: Rules and Priority
description: "Exact resolution order for LinguaX Input Source rules (Web > App > Default) and Mouse scopes (Per-App vs Per-Device vs Global)."
keywords:
  - linguax rule priority
  - input source priority mac
  - mouse app scope override
  - linguax domain matching order
---

# Rules and Priority

Whenever more than one setting could apply to the window in front of you, LinguaX follows deterministic specificity rules — no hidden heuristics and no guesswork.

## 1. Input Source resolution order

For automatic input-source switching, LinguaX always resolves from **most specific to most general**:

**`Web Rule (exact host)` → `Web Rule (parent domain)` → `App Rule` → `Default Source`**

```mermaid
flowchart TD
    S([Foreground app or tab changes]) --> B{Supported browser?<br/>Safari · Chrome · Edge · Brave · Opera · Arc}
    B -- No --> AR{App Rule matches?}
    AR -- Yes --> A1[Apply App Rule]
    AR -- No --> GD[Apply Default Source]
    B -- Yes --> EX{Web Rule matches<br/>exact host? www. stripped}
    EX -- Yes --> W1[Apply exact Web Rule]
    EX -- No --> PR{Web Rule matches<br/>parent domain?}
    PR -- Yes --> W2[Apply parent Web Rule]
    PR -- No --> BAR{Browser App Rule exists?}
    BAR -- Yes --> A2[Apply browser App Rule]
    BAR -- No --> GD
```

### Key behaviors to know
- **Leading `www.` is ignored:** A rule for `example.com` matches both `example.com` and `www.example.com`.
- **Subdomain overrides parent:** If you define both `google.com → ABC` and `docs.google.com → Pinyin`, then `mail.google.com` uses `ABC` (parent fallback) while `docs.google.com` uses `Pinyin` (exact match wins).
- **Direct Shortcuts always act immediately:** Triggering a hotkey in **Input Sources → Shortcuts** switches your layout immediately in the current window until the next app/tab context switch occurs.
- **Firefox:** Because Firefox does not expose active tab URLs for Web Rules, Firefox resolves directly via `App Rule → Default Source`.

## 2. Mouse scope & override resolution order

Mouse settings are divided across three clear scopes — **Per-App (`APP SCOPE`)**, **Per-Device**, and **Global**:

| Setting | Resolution order | Notes |
| --- | --- | --- |
| **Button & gesture mappings** | **Per-App (`APP SCOPE`)** → **Global** | Matched by the frontmost app's bundle ID |
| **Smooth Scroll on/off** | **Per-App (`APP SCOPE`)** → **Global** | Holding any modifier (`⌘ ⌥ ⌃ ⇧ Fn`) temporarily bypasses smoothing regardless of scope |
| **Smooth Scroll feel** (`Min Step`, `Speed Gain`, `Duration`) | **Global only** | Shared across all apps where smoothing is enabled |
| **Reverse Vertical / Reverse Horizontal** | **Global only (mice)** | Applies to mice only; Apple Trackpad is never reversed |
| **Pointer Speed** | **Per-Device** | Saved per mouse model (identical VID:PID units share one profile) |
| **Logitech Hardware DPI** | **Per-Device** | Saved per compatible Logitech mouse and restored after wake/reconnect |

### Precedence within a single mouse button
1. If **Modifier Hold** is assigned to a slot, it takes exclusive ownership of that slot (zero delay on press/release; replaces other gestures on that button).
2. Otherwise, **Directional Drag** triggers when you press and move past the drag threshold, **Long Press** triggers after holding still for **0.5s**, and **Click / Double-Click** resolve on quick taps.
3. On wheel-tilt / thumbwheel slots (`WL` / `WR`), only **Click** is configurable (unmapped tilting wheels continue scrolling while held).

## Keeping rules easy to reason about

- Let **Default Source** (Input Sources) and **Global** (Mouse) cover ~80% of your apps, and add overrides only for genuine exceptions.
- Avoid duplicate Web Rules for the same host.
- If a rule does not fire as expected, verify permissions first ([Permissions on macOS](/docs/troubleshooting/permissions-on-macos)) and confirm LinguaX is not paused (top-right **Pause** pill).

## Related docs

- [App & Website Rules](/docs/input-source/app-and-website-rules)
- [App-Scoped Overrides](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [How LinguaX Works](/docs/concepts/how-linguax-works)
- [Common Issues](/docs/troubleshooting/common-issues)
