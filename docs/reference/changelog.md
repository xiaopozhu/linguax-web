---
title: Changelog
description: Track LinguaX releases for Mac, including mouse controls, keyboard shortcuts, input-source switching, AIx improvements, and fixes in stable and beta builds.
image: /img/linguax-mouse.png
keywords:
  - LinguaX changelog
  - LinguaX release notes
  - macOS mouse enhancement updates
  - smooth scrolling updates
  - input switching updates
---

This page tracks notable LinguaX app release notes, including input switching, mouse enhancement, smooth scrolling, and gesture updates.

## 2025.12.6203

_Summary: This beta adds wireless mouse low-battery alerts, polishes the PopX workspace and default selection bar behavior, makes automatic translation more predictable, reduces background memory and scrolling overhead, and fixes pause/resume responsiveness during meetings and screen annotation._

### Improvements

- **Mouse low-battery alerts:** Added a subtle low-battery indicator on the menu bar icon and a floating reminder when a supported wireless mouse runs low, alongside more reliable 2.4G wireless battery reporting.
- **PopX workspace & default refinements:** Streamlined built-in extensions by removing low-frequency tools; polished the selection bar preview, quick actions list, and inspector layout; set the selection bar to off by default (with text labels and 5 default quick actions once enabled); and clarified AIx Service prompts.
- **Predictable automatic translation:** Improved automatic translation language detection so target languages stay consistent, and displayed the active language pair directly in settings.
- **Trial guidance & localized pricing:** Refined trial status reminders and added localized pricing links.
- **Lower memory & scrolling overhead:** Reduced background memory retention for FlowX clipboard syncing and closed settings windows, and trimmed unnecessary work during smooth scrolling.

### Fixes

- **Pause & resume reliability:** Fixed an issue where pausing LinguaX could leave mouse input interfering with meetings or screen annotation, and where mouse gestures could stop working after resuming.
- **PopX selection in modern desktop apps:** Fixed an issue where selecting text in Electron and web-based desktop apps could fail to trigger the PopX selection bar.
- **Wireless mouse & keyboard detection:** Fixed issues where keyboards or keyboard-only Logitech receivers could be misidentified as mice, and where combo Bluetooth/USB mice could be filtered out.
- **Settings spacing consistency:** Unified section header and empty-state spacing across settings pages.

## 2025.12.6202

_Summary: This beta introduces the PopX selection extension platform with .linguaxext package installation, merges Shortcuts and Input Sources into one workspace, adds multi-peer FlowX screen switching, and brings flexible Hold Key mouse actions, vector mouse diagrams, and Logitech G903 support._

### Improvements

- **PopX selection extension platform:** Evolved AIx into PopX with built-in editing and formatting tools, one-click .linguaxext package installation (URL templates, JavaScript, shell scripts, Siri Shortcuts, and AIx prompts), customizable toolbar size presets, and a scaled overflow menu.
- **Unified Shortcuts & Input workspace:** Combined keyboard shortcuts and per-app/per-website input source rules into a single Shortcuts & Input module with a refreshed General overview.
- **FlowX screen switching & full localization:** Renamed Flow to FlowX, added a Switch FlowX Screen action bindable to any keyboard shortcut or mouse gesture with multi-peer cycling, and completed localization across all 9 languages.
- **Flexible Hold Key actions & mouse upgrades:** Hold a mouse button to keep pressing any regular key, single modifier, or key combination; replaced static mouse images with crisp vector diagrams; added Logitech G903 / G903 HERO LIGHTSPEED support; and prioritized button-press detection in mouse identification.

### Fixes

- **First press after launch or wake:** Fixed an issue where the first press on a mouse button configured with a Hold action could be ignored after relaunching LinguaX or waking from sleep.
- **Arrow-key shortcut recording:** Fixed an issue where recording arrow keys could unexpectedly include the Fn modifier.
- **PopX execution & sync reliability:** Fixed clipboard replacement timing in editable fields, hardened script execution, and ensured PopX and AIx preferences refresh immediately after iCloud sync.

## 2025.12.6103

_Summary: This stable update expands mouse Hold actions to support regular keys and combinations, introduces crisp vector mouse diagrams, adds Logitech G903 support, and streamlines mouse identification._

### Improvements

- **Flexible Hold Key actions:** Hold a mouse button to keep pressing any regular key (such as arrow keys with repeat), a single modifier key, or a full key combination, while keeping existing modifier-hold mappings compatible.
- **Vector mouse illustrations:** Replaced static mouse images with crisp vector diagrams that match your mouse's layout and adapt cleanly to light and dark appearance.
- **Logitech G903 & G903 HERO LIGHTSPEED support:** Added device recognition, button mapping, and custom layout diagrams for Logitech G903 and G903 HERO LIGHTSPEED mice.
- **Faster mouse identification:** Placed button-press detection at the top of the mouse identification sheet, with manual model selection available below.

### Fixes

- **Arrow-key shortcut recording:** Fixed an issue where recording arrow keys could unexpectedly include the Fn modifier.
- **Update relaunch reliability:** Streamlined app startup handling so updating and relaunching LinguaX completes cleanly.

## 2025.12.6201

_Summary: This beta update adds customizable DPI button support for Logitech G304/G305 mice, unifies macOS 27.3 permission checks and prompts, and streamlines app relaunch behavior during updates._

### Improvements

- **Logitech G304/G305 DPI button support:** Customize the top DPI button on Logitech G304/G305 mice and display the unified model name in device settings.

### Fixes

- **macOS 27.3 permission checks & guidance:** Unified control permission detection and setup prompts for a smoother onboarding experience on macOS 27.3.
- **Update relaunch reliability:** Streamlined app startup handling so updating and relaunching LinguaX completes cleanly.

## 2025.12.6102

_Summary: This stable maintenance update adds one-click wireless host switching on compatible Logitech mice, adds DPI button customization for Logitech G304/G305, and improves Bluetooth mouse recovery and macOS 27.3 permission checks._

### Improvements

- **One-click mouse host switching:** Assign wireless host switching on compatible multi-device Logitech mice directly to a mouse button or gesture.
- **Logitech G304/G305 DPI button support:** Customize the top DPI button on Logitech G304/G305 mice and display the unified model name in device settings.

### Fixes

- **Bluetooth mouse wake & DPI recovery:** Improved Bluetooth mouse detection after waking your Mac or reconnecting, and restored saved DPI settings automatically.
- **macOS 27.3 permission checks & guidance:** Unified control permission detection and setup prompts for a smoother onboarding experience on macOS 27.3.
- **AIx quota feedback:** Clearer error messages when an AIx service account has insufficient balance or quota.

## 2025.12.6200

_Summary: This beta introduces LinguaX Flow for sharing one mouse, keyboard, and clipboard across Mac and Windows, adds native Razer Basilisk V3 Pro controls, and lets you switch paired mouse hosts with a single button or gesture._

### Improvements

- **LinguaX Flow (Mac & Windows):** Move your cursor across any screen edge to control up to 4 paired Mac and Windows computers over your encrypted local network, with one-click 6-digit pairing, drag-and-drop screen arrangement, automatic Command/Ctrl mapping, and instant clipboard and file sharing.
- **Razer Basilisk V3 Pro support:** View battery and charging status, adjust DPI in real time (100–30,000), and remap extra USB and 2.4G wireless buttons including the thumb paddle, DPI keys, and scroll-mode button without installing Razer Synapse.
- **One-click mouse host switching:** Assign wireless host switching on compatible multi-device mice directly to a mouse button or gesture.
- **Safer remote control & live status:** Shows a clear toolbar status pill while controlled remotely, returns control immediately when you type or move locally, and always keeps the emergency return shortcut available.

### Fixes

- **Bluetooth mouse wake & DPI recovery:** Improved Bluetooth device detection and DPI restoration after waking your Mac or reconnecting a mouse.
- **AIx quota feedback:** Clearer error messages when an AIx service account has insufficient balance or quota.

## 2025.12.6100

_Summary: This stable release brings all 6000-series beta upgrades to everyone, plus per-app smooth-scroll controls and a unified keyboard action menu._

### Improvements

- **Smooth-scroll app exceptions:** Enable or exclude specific apps directly in Scroll settings, with quick add and hover-to-remove controls.
- **Unified keyboard action menu:** Pick keyboard shortcut actions from the same organized cascading menu used for mouse settings, and change the action of an existing shortcut directly.
- **Flexible mouse gestures & scrolling:** Hold a mouse button for trackpad-style scrolling, keep single and double clicks alongside Hold actions, map left/right modifier keys, and reorder mouse device tabs by dragging.
- **Expanded Logitech mouse controls:** Added wired Logitech G DPI adjustment, Logitech M850 L support, horizontal wheel tilt and thumbwheel controls, and side-button scroll combinations.
- **Smarter AIx workflow:** Added translation language preferences, a movable and resizable result window with improved formatting, pinned custom actions, clearer privacy controls, and OpenAI-compatible custom service options.
- **Refreshed settings & macOS 27.3 readiness:** Cleaner workspace layout, Delete / Forward Delete key recording, streamlined Finder/Terminal/appearance actions, and updated permission guidance.

### Fixes

- **Shortcut & localization polish:** Prevented saving duplicate media-control shortcuts, fixed unassigned shortcut labels across all 9 languages, and aligned shortcut modifier-key handling after pasted text or recorded keys.
- **Mouse & connection reliability:** Improved control recovery after sleep, reconnect, and diagnostics, and ensured LinguaX starts quietly in the background at login.

## 2025.12.6029

_Summary: This beta adds held-button trackpad-style scrolling, lets Hold actions coexist with single and double clicks, and improves mouse setup and macOS permission guidance._

### Improvements

- **Trackpad-style scrolling:** Hold a configured mouse button and move the mouse to scroll horizontally or vertically, including at the edge of the screen.
- **More flexible button mappings:** Keep single and double clicks alongside Hold actions, with more reliable transitions between clicking, held modifiers, and scrolling.
- **Easier mouse setup:** Drag mouse device tabs to reorder them, and choose actions from menus tailored to the selected gesture.
- **Updated permission guidance:** Clearer setup instructions and updated guidance for macOS 27.3.
- **Streamlined system actions:** Refined Finder, Terminal, Empty Trash, appearance switching, and desktop-switching actions.

### Fixes

- **Logitech Bluetooth controls:** Improved reliability of mouse controls after running diagnostics.
- **Diagnostic reports:** Improved report layout and made capture status easier to identify.

## 2025.12.6027

_Summary: This beta fixes modifier-key state after shortcuts and preset-text pasting, and improves how compatible Logitech mouse controls become available._

### Fixes

- **Shortcut modifier keys:** Fixed cases where running a recorded or system shortcut could leave Command, Shift, or other modifiers treated as held, causing subsequent mouse clicks or mapped gestures to behave incorrectly.
- **Preset-text pasting:** Fixed Command-key state after pasting preset text so subsequent input is not affected.
- **Logitech mouse controls:** An unavailable button or wheel feature no longer prevents other available controls on the same connection from working. Temporarily unavailable features are retried without interrupting controls that are already active.

## 2025.12.6026

_Summary: This beta adds DPI adjustment for compatible wired Logitech G mice, improves wheel tilt and thumbwheel controls, and refines license feedback and AIx._

### Improvements

- **Wired Logitech G DPI adjustment:** Adjust pointer sensitivity on compatible wired Logitech G mice, with more reliable DPI recovery after waking your Mac.
- **Wheel tilt and thumbwheel controls:** Use horizontal scrolling and mapped gestures on compatible Logitech mice, with smoother horizontal scrolling. Holding wheel tilt continues scrolling when that direction has no custom action mapped.
- **Clearer license feedback:** Activation status, license reminders, and purchase or renewal options are more consistent and easier to understand.
- **Refined AIx result display:** Updated the display of formatted AIx responses, including headings, lists, code blocks, and tables.

### Fixes

- Improved mouse-button and combined-gesture reliability when reconnecting or switching between native controls and custom mappings.
- Improved horizontal-scroll direction and responsiveness, including thumbwheel direction on compatible mice.
- Improved how saved keyboard mappings take effect after edits or synchronization.
- Fixed overlapping AIx requests during service-status refreshes.

## 2025.12.6020

_Summary: This beta adds Logitech M850 L support and left/right modifier choices, improves side-button scrolling on compatible Logitech mice, and makes AIx selection-menu settings clearer._

### Improvements

- **Logitech M850 L support:** The standard edition now has mappings for wheel click, Back, Forward, and the top DPI/pointer-speed button.
- **Left and right modifier keys:** Mouse shortcuts can now preserve left/right Command, Option, Control, and Shift. Held-modifier actions also offer separate left/right choices.
- **Side-button scrolling:** On compatible Logitech mice such as Lift, hold a configured side button and scroll to trigger your mapped actions, with smooth scrolling and more consistent zoom behavior.
- **Clearer AIx setup:** The selection-menu switch is now available in Overview. Quick-action visibility, browser text access, and text-transfer review have clearer labels and explanations.

### Fixes

- AIx now waits until you accept text-transfer terms for the selected service before enabling the selection menu. Changing to a service without consent, or withdrawing consent, disables the menu.

## 2025.12.6017

_Summary: This beta adds Delete key mapping support, makes mouse troubleshooting easier to find, and improves license reminders and zoom-action guidance._

### Improvements

- Easier mouse troubleshooting: a new link below Test Gestures opens the official guide to conflicts with other mouse tools.
- Clearer license reminders: trial and license notices now use a native reminder window, with direct access to purchase or renewal and fewer repeated reminders.
- Clearer zoom setup: Trackpad Zoom actions now explain that you should hold the mapped mouse button and scroll the wheel to zoom.

### Fixes

- Fixed standalone Delete (⌫) and Forward Delete (⌦) clearing a recording instead of being recorded. Both can now be used as mapping trigger or output keys, including modifier combinations. Use the × button to clear a recording.


## 2025.12.6016

_Summary: This beta makes AIx open more reliably for intentional text selections, improves automatic translation, and expands support for custom AI services._

### Improvements

- More intentional AIx activation: AIx now focuses on genuine text-selection gestures and the currently focused selection.
- More flexible custom AI connections: OpenAI-compatible services share a streamlined connection flow, with optional Temperature and Top P controls.
- More reliable automatic translation: AIx follows the order of your language preferences and verifies the selected target language before returning a translation.
- Broader scrolling compatibility: Smooth scrolling now preserves native event details expected by more macOS apps.

### Fixes

- Reduced unwanted AIx popups after clicking buttons, controls, or other non-text interface elements.
- Fixed cases where Automatic translation could return text in the source language instead of the preferred target language.
- Improved smooth-scrolling behavior in apps that handle scroll events differently from web browsers.

## 2025.12.6013

_Summary: This beta improves how AIx chooses translation languages, especially when selected text mixes natural language with links, product names, or Markdown._

### Improvements

- Smarter language detection: AIx now focuses on the natural-language content instead of letting links, product names, or formatting skew the decision.
- Better target selection: Automatic mode uses your current LinguaX and macOS language preferences, then chooses a target that differs from the source.
- Fresh automatic routing: returning to Automatic mode makes a new choice from your current preferences instead of reusing a previously selected target language.

### Fixes

- Fixed cases where Chinese text containing English links or product names could be mistaken for English and translated back into Chinese.

## 2025.12.6012

_Summary: This beta makes AIx results easier to shape and reuse, adds composed horizontal scrolling, and refreshes settings for faster day-to-day setup._

### New features

- AIx language controls: choose the language used for translations and summaries, or let Automatic mode pick a suitable target based on the source and your language preferences.
- Flexible AIx results: move the result window from its title bar and resize it to fit longer content.
- Quick access to custom actions: pin custom AIx actions while editing them so they stay close at hand.
- Horizontal scrolling actions: map Scroll Left and Scroll Right alongside other mouse buttons and gestures.

### Improvements

- Cleaner settings: more consistent controls, clearer navigation, better-aligned layouts, and expanded localization across the app.
- Lighter resource use: hidden AIx results and Settings content are released when no longer needed, while app icons load through a more efficient cache.
- Better organized actions: gesture and scrolling choices are grouped more clearly, making mouse setup easier to scan.

### Fixes

- LinguaX now starts quietly in the background when launched at login instead of opening Settings.
- Improved AIx result-window dragging and resizing for a more dependable floating result experience.
- Refined status messages and controls while configuring mouse actions.

## 2025.12.5200

_Summary: This stable release brings LinguaX's macOS 27 compatibility improvements to everyone, with more reliable shortcut recording, Space switching, and wired Logitech G-series wake recovery._

### Improvements

- More reliable shortcut recording: key combinations are captured consistently without triggering matching menu commands, with clearer recording controls.
- macOS 27 readiness: mapped window, editing, screenshot, navigation, and other common actions continue to run reliably.

### Fixes

- Fixed an issue where the shortcut recorder appeared focused but did not capture keys on macOS 27.
- Restored mapped Switch Space Left and Switch Space Right actions on macOS 27, with the familiar fluid transition.
- Custom button mappings on wired Logitech G-series mice now recover automatically after your Mac wakes, without unplugging the mouse or restarting LinguaX.

## 2025.12.5120

_Summary: This beta restores mapped Space switching on macOS 27 and improves wake recovery for wired Logitech G-series mice._

### Fixes

- Mapped Switch Space Left and Switch Space Right actions work again on macOS 27, with the familiar fluid transition.
- Custom button mappings on wired Logitech G-series mice recover automatically after your Mac wakes, without unplugging the mouse or restarting LinguaX.

## 2025.12.5118

_Summary: This beta improves macOS 27 compatibility for mapped system actions and fixes shortcut recording so key combinations are captured reliably without triggering menu commands._

### Improvements

- macOS 27 readiness: mapped window, editing, screenshot, navigation, and other common actions continue to run reliably.
- Clearer shortcut recording: the recorder now behaves like a familiar button, with clearer prompts, spacing, and controls.

### Fixes

- Fixed an issue where the recorder appeared focused but did not capture keys on macOS 27.
- Fixed menu commands being triggered instead of recorded.
- Prevented unwanted automatic recording and made saved shortcuts easier to clear.

## 2025.12.5017

_Summary: Bluetooth Logitech mouse features now recover more reliably after sleep, wake, and reconnects; restoring defaults uses the mouse's own default DPI; and MX Master 2S special-button compatibility is improved._

### Improvements

- Steadier recovery: custom buttons, DPI controls, and scroll-wheel mode reconnect more consistently after your Mac wakes or your mouse reconnects, including during quick sleep-and-wake cycles.
- Accurate default DPI: Restore Defaults now returns supported Logitech mice to the default DPI reported by the device.

### Fixes

- Fixed an issue where Logitech-specific controls could stop responding after a short sleep-and-wake cycle.
- Improved compatibility with older MX Master 2S firmware so the T and scroll-mode buttons can be mapped and used normally.

## 2025.12.5014

_Summary: LinguaX now pauses Bluetooth mouse activity while the display is asleep, reducing unnecessary background power use, preventing unexpected screen wake-ups, and reconnecting automatically after the display wakes._

### Improvements

- Lower sleep-time power use: mouse battery and feature checks pause when the display sleeps, reducing unnecessary Bluetooth activity.
- Automatic recovery: Bluetooth mouse features reconnect after the display wakes, without requiring an app restart.

### Fixes

- Fixed an issue where periodic Bluetooth mouse checks could wake the screen while the Mac was resting.
- Improved connection handling when the display goes to sleep during an in-progress mouse check.

## 2025.12.5013

_Summary: Wired Logitech G-series mice (like the G502 HERO) now support button capture and custom mappings, the G502 family's button layouts are corrected, your saved DPI is restored automatically after reconnects, and background power usage is lower._

### New features

- Wired Logitech G-series support: USB-connected G-series mice (G502 HERO and siblings) can now capture buttons and run custom mappings, on par with their wireless counterparts.
- G102 LIGHTSYNC support: buttons are recognized and mappable; the DPI button becomes configurable once remapped in G HUB.

### Improvements

- Faster, steadier G-series recovery: waking from sleep or replugging a receiver re-arms button capture quickly, and your saved DPI is restored automatically when the device comes back online.
- Corrected G502 family layouts: side buttons and the tilt wheel on G502 X models now map to the right physical buttons; legacy G502 layouts fixed too.
- Lighter background footprint: mouse-movement tracking now runs only when needed, and device event handling uses less CPU.
- Clearer settings layout: keyboard and mapping groups expand as full rows, and app icons are larger and sharper.

### Fixes

- Fixed cases where a DPI slider change could be ignored or overwritten.
- Fixed an occasional glitch where app icons in settings displayed incorrectly.
- Several stability fixes for setups with multiple mice or receivers connected at once.

## 2025.12.5005

_Summary: A big quality release — a redesigned first-run permission onboarding, one-click import/export for your mouse mappings, faster input switching in Safari and Chromium (no more AppleScript polling), and a ground-up rework of the Bluetooth / HID layer for steadier reconnects, wake-ups, and multi-device setups._

### New features

- Redesigned first-run onboarding: a clearer step-by-step permission flow with better visuals, live status hints, and full localization in 9 languages. Walks you through Accessibility and Input Monitoring, then hands you off cleanly to the main app.
- Mouse config import / export: back up your entire mouse mapping setup to a file, or move it to another Mac. Import shows a preview and lets you choose merge or overwrite. Default location is `~/Downloads`.
- Fresh app icon: updated to the new LinguaX logo.

### Improvements

- Safari tab-aware input switching: switching between Safari tabs on different sites now switches your input source correctly (previously it could stick to the last tab's language).
- Snappier Chromium URL switching: Chrome / Edge / Arc / Brave now react to page changes the moment they happen, instead of being polled. Also lighter on CPU.
- Steadier reconnects and wake-ups: the Bluetooth / HID plumbing was reworked from the ground up. Waking from sleep, plugging / unplugging receivers, and switching Easy-Switch channels are all more reliable, especially with multiple mice connected at once.
- Steadier action feedback HUD: the on-screen action marker no longer drifts or jitters on its first frame, and stays put across the screen edge.
- Cleaner permission handling during onboarding: the app no longer triggers surprise system permission prompts while you're still in the setup flow.

### Fixes

- Fixed a case where the shortcut-recording popup could silently ignore key presses.
- Fixed a case where a stale connection on one Bluetooth mouse could disturb writes to other connected mice.
- Fixed several rare crashes tied to disconnect / reconnect churn and waking from sleep.
- Fixed a case where reloading action mappings could leave a "held" button stuck across devices.
- Restored missing "Not now" / "I'll restart later" translations and polished onboarding copy across all 9 languages.

## 2025.12.4866

_Summary: Fixes the Logitech scroll-mode (SmartShift) button on setups where it previously wouldn't respond — mice without a thumb button (MX Anywhere 3) and setups with multiple Unifying receivers — plus reliable shortcut triggering in Final Cut Pro and other pro apps, new M750 / M750 L support, and richer screenshot actions._

### New features

- Logitech M750 / M750 L support: buttons on the M750 and M750 L are now recognized and mappable.
- Identified side buttons on virtual mouse: the virtual mouse view now labels each recognized side button, making it easier to see which button you're configuring.
- Richer screenshot actions: two new "copy to clipboard" screenshot variants added, and five existing screenshot actions renamed to match the system Screenshot menu for easier discovery.

### Improvements

- Clearer empty-state hint: the mouse mapping panel now tells you a single button can hold multiple gestures, removing the impression that only one is allowed.
- Softer unrecognized-device prompt: the setup prompt for unknown devices is less alarming and clearer about what will happen next.
- No feedback HUD on Space switch: the on-screen action marker no longer flashes when switching Spaces, so the transition stays clean.
- Quieter Bluetooth polling: devices that don't support HID++ DPI / scroll-mode probes are no longer polled endlessly, cutting background load and saving power.
- Improved German localization: German UI strings polished across the app.

### Fixes

- Fixed the scroll-mode (SmartShift) key not working on Logitech mice without a thumb button (e.g. MX Anywhere 3).
- Fixed the scroll-mode key failing when several Unifying / Bolt receivers are plugged in at once.
- Fixed mapped shortcuts silently failing in Final Cut Pro and other apps that require device-level modifier flags.
- Fixed a stray "empty action" feedback marker that could briefly appear on screen.
- Fixed a rare startup crash when connecting a Logitech Bluetooth mouse while the app is launching.
- Fixed a small memory leak when unregistering keyboard action triggers.
- Fixed spurious action-mapping reloads when refreshing DPI or battery status.

## 2025.12.4861

_Summary: A reliability-focused release for Logitech Bluetooth mice — buttons recover faster and more dependably after an Easy-Switch hand-off or waking from sleep — plus on-screen action feedback and expanded modifier-hold._

### New features

- Action feedback: a small marker briefly appears at the bottom-center of the screen when a mapped keyboard/mouse action fires, so you can tell it triggered (toggle off in Settings).
- Expanded Modifier Hold: ⌘ / ⌃ / ⇧ / ⌥ now all support "hold to apply, release to restore" (previously Fn only).
- Cleaner input-source rules: App / Web rules now use a clearer segmented switch.

### Improvements

- Faster Bluetooth recovery: Logitech Bluetooth mice restore the scroll-mode key, side buttons and more faster and more reliably after an Easy-Switch hand-off or waking from sleep.
- DPI persists: Bluetooth mouse DPI now keeps your set value after restart / wake instead of falling back to default.
- No first-press delay: fixed a delay on the first button press after the mouse had been idle for a while.
- Steadier connection: overall improvements to Bluetooth connection stability and power use.

### Fixes

- Fixed occasional unexpected quits when using Logitech Bluetooth mice — the Bluetooth layer was reworked from the ground up to be more stable.
- Fixed a rare startup crash — a database load failure now recovers safely instead of quitting the app.

## 2025.12.4850

_Summary: Adjust your Logitech mouse's DPI and scroll-wheel mode right inside the app — no official driver needed — plus run Apple Shortcuts from mouse buttons and keyboard mappings, and a new option to hide the menu bar icon._

### New features

- Adjust mouse DPI: set your Logitech mouse pointer speed (DPI) with a slider directly in the app, over both USB and Bluetooth, without installing the official driver.
- Toggle scroll-wheel mode: a new "Toggle Scroll Wheel Mode" action switches between free-spin and ratchet scrolling in one click (Logitech SmartShift).
- Run Apple Shortcuts: both mouse buttons and keyboard mappings can now run your Apple Shortcuts.
- Hide the menu bar icon: an option in Settings hides the top menu bar icon for a cleaner look; reopening the app restores it.

### Improvements

- Tidied up the action menu: "Open Application" now lives under the "Apps & Windows" submenu, and Shortcuts sits on its own at the end, making actions easier to find.
- More reliable Bluetooth capability detection: DPI and scroll-wheel probing now retries and resets on failure for steadier reads on Bluetooth mice.

### Fixes

- Fixed Logitech M720 and similar devices being ignored — composite Bluetooth devices that declare both mouse and keyboard are now recognized correctly.
- Fixed already-bound combos getting disabled during recording — keyboard triggers are no longer permanently turned off while recording a mouse shortcut.
- Fixed flicker and stutter in the Shortcuts picker for a smoother, more stable list.
- Fixed several scroll-wheel mode toggle glitches around rapid double-clicks and reconnects.

## 2025.12.4845

_Summary: A big upgrade to mouse-button keyboard shortcuts — record richer combos (including ones that were previously impossible), plus a new Open Application action and Logitech Lift support._

### New features

- Mouse buttons can now record Fn-based combos, such as Fn + Space.
- Mouse buttons can be set to send a single modifier key (like Fn) with a quick press.
- Added an "Open Application" action to launch a chosen app from a mouse button.
- Added Logitech Lift support.

### Improvements

- You can now record shortcuts that are already in use. Even if a combo such as ⌘⇧V is already bound to another shortcut, recording it for a mouse button now works correctly instead of capturing only the modifiers.
- Clearer shortcut display: a standalone modifier now shows as an icon plus label.
- Redesigned the device Diagnostics Center with a cleaner layout and one-tap diagnostics export, making device issues easier to investigate and report.

### Fixes

- Fixed the battery indicator flickering between green and red on some Logitech devices.
- Fixed the Stage Manager action not running.
- Removed non-functional checkmarks from some menu items to avoid confusion.
- Fixed repeated clicks opening multiple app-picker panels.

## 2025.12.4834

_Summary: New side-button swipe and modifier-hold gestures, fluid Space switching, and more reliable licensing across system upgrades and iCloud changes._

### New features

- Added swipe trigger modes for side-button drags, so dragging a side button up/down/left/right can trigger different actions, with a clear on-screen mode indicator.
- Added a modifier-hold mouse gesture that triggers an action while a modifier is held — ideal for push-to-talk voice input tools like Typeless, where the action stops as soon as you release.
- Added fluid, trackpad-like Space switching for smoother desktop transitions with your mouse.

### Improvements

- Redesigned device licensing so activation stays valid after macOS upgrades, iCloud account changes, or device migration.
- Improved horizontal scrolling reverse and compatibility for more consistent behavior across apps.
- The running-apps list now refreshes automatically when apps launch or quit, making per-app setup easier.
- Optimized settings UI rendering for smoother scrolling in the app scope switcher.

### Fixes

- Fixed cases where smooth scrolling could stop working.
- Fixed app-specific overrides that could swallow events in other apps.
- Fixed horizontal-scroll button ID parsing in app override configurations.

## 2025.12.4816

_Summary: Per-app smooth scrolling, steadier mouse gestures, and improved side-button/device recognition._

### New features

- Added per-app smooth scrolling controls so each app can have a scrolling behavior that fits how you use it.
- Added Logitech G502 X recognition for more accurate model detection and setup.

### Improvements

- Improved mouse gesture timing so drag and swipe actions feel more predictable during daily use.
- Improved automatic side-button mapping for recognized mice, reducing manual setup after detection.
- Refined mouse enhancement controls and improved About page icon appearance in dark mode.

### Fixes

- Fixed thumb-button and wheel-tilt setup issues affecting some mouse models, including MX Master 3.
- Fixed smooth scrolling edge cases so scroll distance remains more natural when smoothing is disabled or bypassed.
- Fixed gesture coordination issues that could make complex mouse actions trigger inconsistently.

## 2025.12.4811

_Summary: Clearer media-control organization, broader key-trigger coverage, and stronger mouse compatibility._

### New features

- Added a dedicated Media Control category so playback and volume actions are easier to find and configure.

### Improvements

- Reorganized system-setting action types into clearer groups for faster action selection.
- Expanded keyboard trigger support with more navigation and consumer/media keys.
- Unified media-control icon semantics to improve recognizability across menus.

### Fixes

- Improved button recognition and mapping stability for devices like MX Master 2S and M585.
- Fixed inconsistent default selection behavior in system-setting menus.

## 2025.12.4805

_Summary: Better shortcut recording flexibility and clearer wheel-tilt localization across languages._

### Improvements

- Allowed plain key bindings in the mouse shortcut recorder, so single-key triggers can be recorded directly.
- Improved localization for wheel tilt left/right labels to make direction semantics clearer in multilingual UI.

## 2025.12.4803

_Summary: Stability-focused update for smoother long-running use and a better reopen experience._

### Improvements

- Improved long-session stability for smoother daily use.
- Improved responsiveness during frequent mouse interactions.
- Improved overall runtime consistency for extended sessions.

### Fixes

- Fixed an issue where memory usage could keep rising in some long-running scenarios.
- Fixed an occasional issue where reopening from Dock did not show the status window.

## 2025.12.4801

_Summary: Expanded system actions, clearer categorized picker UX, and completed multilingual action translations._

### New features

- Expanded built-in system actions to cover window controls, editing, screenshot, navigation, and developer workflows.
- Added categorized action picker groups (System Features, Apps & Windows, Document Editing, Finder Actions, Screenshot & Recording, Tabs & Navigation, Developer).
- Added category/action icons in picker menus for faster scanning and selection.

### Improvements

- Improved action picker interaction and width behavior for better readability in the button panel.
- Moved Switch Space Left/Right into System Features for more accurate semantics.
- New Finder Window now opens Home by default.

### Localization

- Completed missing translations for system-action category and action labels across supported locales.

### Fixes

- Stabilized Copy File Path behavior by using the native Cmd+Option+C path.
- Stabilized Move to Trash behavior by using the native Cmd+Delete path.

## 2025.12.4701

_Summary: Multi-device stability, full BLE HID++ support, and per-app gesture override._

### New features

- Added per-app gesture override: configure button behaviors for specific apps independently from global settings.
- Added full BLE HID++ support for Logitech wireless mice via Bluetooth, enabling complete gesture and button mapping.
- Added MX Anywhere 3S thumb-button (SM key) support.
- Added a "Clear model binding" button in device settings to reset device recognition easily.

### Improvements

- Improved multi-mouse stability: each mouse now has fully isolated button and gesture state, preventing cross-device conflicts.
- Tuned double-click detection to align with system settings for more natural trigger behavior.
- Bluetooth devices now recover automatically after sleep/wake without requiring manual reconnection.
- Reduced CPU usage by optimizing mouse-movement event handling in the background.

### Fixes

- Fixed gesture states conflicting between multiple simultaneously connected mice.
- Fixed BLE mouse thumb-button mapping failing in some scenarios.
- Fixed button mappings occasionally becoming inactive after switching apps.
- Fixed device configuration not fully taking effect after clearing settings.

## 2025.12.4614

_Summary: Full thumb-button gesture support, per-device pointer speed persistence, and a major HID runtime reliability pass._

### New features

- Added full SM thumb-button gesture support with stronger mapping coverage for click, double-click, long-press, and swipe actions.
- Added per-device pointer speed persistence, so each mouse keeps its own speed profile.
- Added immediate pointer speed application through a lower-level system path, without app restart.

### Improvements

- Replaced timer-based SM polling with event-driven HID++ reads for lower latency and better efficiency.
- Split blocking HID++ reads out of the serial queue to improve runtime responsiveness under load.
- Added automatic CGEvent tap recovery on system timeout to reduce gesture detection dropouts.
- Improved lifecycle safety by always closing IOHIDManager to avoid long-run Mach port leaks.
- Tuned double-click detection windows for more reliable trigger behavior.

### Fixes

- Fixed virtual press state being interrupted by physical button input.
- Fixed intermittent gesture detection loss caused by timeout edge cases.
- Fixed MX Anywhere 2/2S/3 and MX Master 3S product ID/WPID normalization and mapping inconsistencies.
- Fixed M720 thumb button behavior to keep unsupported gestures from misfiring.

## 2025.12.4601

_Summary: Major reliability upgrade for sleep/wake recovery, HID stability, and unified input runtime._

### New features

- Added per-axis reverse scroll controls, so horizontal and vertical scrolling can be configured independently.
- Added stronger recovery strategy: refresh permissions and critical service states on app activation and system wake.
- Expanded mouse model recognition and improved readability for rule page icons and dark mode.

### Improvements

- Reworked sleep/wake recovery flow to restore critical services and refresh permission state automatically.
- Optimized HID device enumeration using IOKit paths for more stable recognition and less enumeration jitter.
- Unified side buttons, long-press, and gesture semantics into one runtime engine.
- Unified keyboard recorder logic for special keys for more consistent recording and display.
- Enhanced diagnostics (real-time events and export flow) for troubleshooting; disabled by default.

### Fixes

- Fixed horizontal gesture mapping not following reverse-scroll settings correctly.
- Fixed occasional smooth scrolling failure after sleep/wake.
- Fixed unmapped mouse buttons still being intercepted.
- Fixed diagnostics center button layout, window sizing, and multilingual UI details.

### Notes

- This release includes an input module refactor. Diagnostics are intended for troubleshooting and remain disabled by default.

## 2025.12.4500

_Summary: Better Logitech and connectivity support, plus battery and shortcut action enhancements._

### New features

- Added two shortcut actions: open Control Center and Notification Center.
- Added Bluetooth mouse battery level display.
- Added support for configuring more side buttons, with improved multilingual coverage.

### Improvements

- Improved Logitech MX Master 3S support: correct wheel mode switch key display and more accurate button recognition.
- Improved Bluetooth and receiver connectivity: faster device recognition, more accurate battery reporting, and better connection stability.
- Expanded automatic mouse model identification for more precise configuration.
- Added full thumb-button gesture support: single click, double click, swipe, and long press.
- Preserved default system mouse behavior when enhancement features are disabled.
- Improved isolation between multiple connected mice so device mappings do not interfere.

### Fixes

- Fixed incorrect left/right wheel tilt direction mapping.
- Fixed device count display on the home page.
- Fixed rule count display on the home page.

## 2025.12.4401

_Summary: Improved button configuration workflow with a new shortcut recorder and stronger mapping consistency._

### New features

- Added a custom shortcut recorder that supports arbitrary key combinations, including system-reserved keys.
- Added grouped management for keyboard actions and mouse actions in button mapping.

### Improvements

- Refactored the button configuration panel to improve state synchronization when switching gestures.
- Improved mouse speed control using lower-level system APIs for immediate effect without restart.
- Corrected ML/MR wheel tilt direction mapping logic.
- Improved multilingual translations, including iCloud sync-related copy.

### Fixes

- Fixed gesture icon color display issues.
- Fixed action synchronization after switching button configuration.
- Fixed scroll mapping direction errors.
- Fixed multiple missing translation strings in UI.

## 2025.12.4300

_Summary: Expanded mouse mapping capabilities and completed a large storage/runtime performance refresh._

### New features

- Extended mouse button support: added `MR/ML` (mouse right tilt/left tilt) mappings.
- Added in-app language setting switch.
- Added global smooth scrolling option.
- Improved Input Monitoring permission guidance.

### Improvements

- Upgraded storage architecture to CoreData for better performance and data safety.
- Refactored app state management for faster response.
- Improved keyboard and mouse configuration views.
- Improved multilingual translations.

### Fixes

- Fixed mouse button index and mapping display issues.
- Fixed mapping registration when mouse connects/disconnects.
- Fixed input method switching and several system-control-related edge cases.

### Notes

- This release includes a storage architecture migration; first launch may take longer for data migration.

## 2025.12.4260

_Summary: Introduced AppleScript shortcut actions and improved script UX and safety guidance._

### New features

- Added custom script execution via keyboard shortcuts (AppleScript).
- Added 6 built-in script templates:
  - Toggle dark/light mode.
  - Toggle system mute.
  - Restart Dock.
  - Control Spotify playback.
  - Copy current Finder path.
  - Clear clipboard.
- Added security prompts and local execution safety guidance for scripts.

### Improvements

- Optimized shortcut list ordering (new actions shown on top).
- Added color icon indicators for different action types.
- Improved script editor UI.

### Notes

- Some scripts require macOS Automation permissions on first run (for System Events, Finder, etc.).

## Notes

- Use this page for concise, user-facing release notes.
- Prefer high-signal changes over internal implementation noise.
