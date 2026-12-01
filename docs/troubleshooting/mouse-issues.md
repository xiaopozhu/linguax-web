---
title: Mouse Issues
description: "Fix LinguaX mouse issues by symptom — choppy scrolling, dead side buttons, gestures, Pointer Speed vs Logitech DPI, wheel tilt, and sleep/wake recovery."
keywords:
  - mouse side buttons not working mac
  - smooth scrolling stopped mac
  - mouse not recognized mac
  - logitech dpi not working mac
---

# Mouse Issues

This page groups common mouse issues by symptom. Follow the order **symptom → checks → fix**.

If the issue started right after installing LinguaX or upgrading macOS, check [Permissions on macOS](/docs/troubleshooting/permissions-on-macos) and [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools) first.

```mermaid
flowchart TD
    S([Mouse symptom]) --> T{Category?}
    T --> SC[Scrolling choppy / stops]
    T --> SB[Side buttons dead]
    T --> G[Gestures / Modifier Hold]
    T --> DP[Pointer Speed / DPI]
    T --> DR[Device not recognized]
    SC --> SC1{Modifier key held?<br/>⌘ ⌥ ⌃ ⇧ Fn}
    SC1 -- Yes --> SCF[By design — release modifier]
    SC1 -- No --> SC2[Check APP SCOPE Smooth Scroll toggle<br/>& quit competing scroll tools]
    SB --> SB1[Check Test Gestures & APP SCOPE<br/>+ Permissions / Conflicts]
    G --> G1[Check 0.5s hold / drag threshold<br/>& Modifier Hold exclusivity]
    DP --> DP1[Separate Pointer Speed vs HID++ DPI<br/>confirm active device]
    DR --> DR1[Check 23-model list vs Universal HID<br/>reconnect or rebind]
```

## 1. Scrolling is not smooth or stops working

**Checks:**
- **SMOOTH SCROLL → Enabled** is on under **Mouse → Pointer & Scroll**, and the active app in **APP SCOPE** has not toggled Smooth Scroll off.
- **Accessibility** and **Input Monitoring** both show **Granted** in **General → Permissions** (on macOS 27.3+, confirm **Override System Protections**, not **Choose Apps**).
- You are scrolling with a **mouse wheel** — Apple Trackpad scrolling is intentionally passed through untouched.
- No modifier key (`⌘`, `⌥`, `⌃`, `⇧`, or `Fn`) is held down (holding any modifier pauses smoothing by design for zoom).
- No competing scroll tool (Mos, LinearMouse, Mac Mouse Fix, BetterMouse, Logi Options+) is running.

**Fix:**
1. Toggle **SMOOTH SCROLL → Enabled** off and back on once.
2. Test in a plain app like Finder or Safari to rule out an **APP SCOPE** override.
3. If smoothing stopped after sleep/wake, quit and reopen LinguaX once to refresh the event tap.

## 2. Side buttons or thumb button do not respond

**Checks:**
- The button slot has an action assigned in **Mouse** (check both **Global** and the current app in **APP SCOPE**).
- The top-right **Pause** pill is not active.
- No other mouse utility is grabbing the same button — click **Buttons or scrolling not working?** below **Test Gestures** to review conflicts.

**Fix:**
1. Open **Mouse → Test Gestures** and press the physical button to see whether LinguaX receives the event at all.
2. If **Test Gestures** shows nothing, revoke Input Monitoring from competing utilities (such as Logi Options+ or Mac Mouse Fix) and re-check **General → Permissions**.
3. For the **Thumb (`T`)** slot, confirm your mouse is recognized on the Logitech HID++ path — thumb-button long-press requires a recognized Logitech HID++ model.

## 3. Gestures, Modifier Hold, or side-button scroll misbehave

**Checks:**
- **Long Press** requires holding still for **0.5 seconds**; moving early triggers **Directional Drag** instead.
- **Modifier Hold** takes exclusive ownership of a button (saving it replaces other gestures on that slot) and supports **Fn** plus **Left / Right Command, Control, Shift, and Option** (not letter keys or Space).
- **Wheel tilt / thumbwheel (`WL` / `WR`)** supports **Click** only. When unmapped, holding a tilting wheel continues scrolling smoothly.
- **Trackpad Zoom / side-button scrolling:** Hold the mapped mouse button **and** roll the scroll wheel at the same time.

**Fix:**
1. Test the exact timing and drag direction in **Mouse → Test Gestures**.
2. Watch the on-screen mode indicator during directional drags and switch between **Release / Threshold / Interval** if the trigger feels too early or late.
3. Confirm no **APP SCOPE** override is replacing the global gesture in your current app.

## 4. Pointer Speed or Hardware DPI feels wrong or resets

**Checks:**
- **Pointer Speed** (`0.1`–`5.0`) and **Logitech Hardware DPI** are two independent sliders under **Mouse → Pointer & Scroll → DEVICE** — both persist per device.
- Two units of the exact same mouse model (identical VID:PID) share one profile.
- Hardware **DPI** is available only on compatible Logitech HID++ mice (Bluetooth, Bolt/Unifying/LIGHTSPEED receivers, and wired Logitech G-series such as G502 HERO).

**Fix:**
1. Confirm the intended mouse is selected in **Mouse** before moving the slider.
2. On compatible Logitech mice, set **DPI** first, then fine-tune **Pointer Speed**.
3. Click **Reset Defaults** under **ACTIONS** to restore a Logitech mouse to its hardware default DPI and default Pointer Speed (`1.0`).

## 5. Device not recognized or missing extra slots

**Checks:**
- Check whether your mouse is in the **23-model enhanced recognition list** in the [Mac Mouse Compatibility Database](/tools/mouse-compatibility). Unlisted mice (including **MX Ergo**, **G Pro X Superlight / Superlight 2**, and **G102 LIGHTSYNC**) run on **Universal HID** (smooth scrolling, Pointer Speed, and click-based standard buttons — no extra model-specific slots).
- **Apple Magic Mouse 2** has 0 configurable slots and is intentionally hidden from the device list.
- **Logitech M850 L:** Standard edition (PID `0xB049`) is supported (`M`, `S1`, `S2`, and `T` = top button); Business edition is not in the list.

**Fix:**
1. Wake Bluetooth mice by clicking once and wait a few seconds for HID++ discovery to finish.
2. Unplug and replug USB receivers or wired mice if the device list did not refresh.
3. If your Logitech mouse is on a Bolt or Unifying receiver that needs pairing, use our [in-browser pairing tool](/tools/pair-logitech-receiver).

## 6. Mappings fail after sleep/wake

1. Wait 2–3 seconds after waking your Mac for Bluetooth mice to reconnect (LinguaX pauses Bluetooth checks while the display sleeps to save battery and reconnects automatically on wake).
2. If buttons still do not respond, quit and reopen LinguaX and verify **General → Permissions**.

## Still not resolved?

Open **General → Support → Diagnostics Center**, reproduce the problem while the panel stays open, click **Export Diagnostics**, and email the bundle with your mouse model and connection type (Bluetooth / Bolt / Unifying / LIGHTSPEED / Wired USB) to **[hello@linguax.app](mailto:hello@linguax.app)**. See [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics).

## Related docs

- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
- [Device Compatibility](/docs/mouse-plus/device-compatibility)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)
