---
title: Logs and Diagnostics
description: "Open LinguaX Diagnostics Center, capture and export logs, and prepare a reproducible report that speeds up support."
keywords:
  - linguax logs
  - linguax diagnostics
  - linguax bug report
---


Good diagnostics significantly reduce support turnaround time.

## Open Diagnostics Center {#how-to-enable-diagnostics-in-release-build}

### Capture and export {#session-unlock-from-settings}

1. Open LinguaX and choose **General → Support**.
2. Click **Diagnostics Center** in the **Diagnostics** section. Capture starts automatically when the panel opens.
3. Keep the panel open while reproducing the issue.
4. Click **Export Diagnostics** to save the diagnostic bundle, then send it with your reproduction steps to support.

```mermaid
flowchart TD
    S["General → Support"] --> D["Open Diagnostics Center"]
    D --> R["Keep the panel open and reproduce the issue"]
    R --> E["Export Diagnostics"]
    E --> A["Send the bundle and reproduction steps to support"]
```

Capture stops automatically when you close the diagnostics panel. Exports include application and device logs; they do not include typed text or license-file contents.

## What to collect

- LinguaX version
- macOS version
- affected app/browser name
- affected domain (if website rule related)
- issue timestamp
- exact expected behavior vs actual behavior
- concise reproduction steps

## Reproduction template

1. Open `<app or website>`.
2. Switch from `<context A>` to `<context B>`.
3. Actual: `<what happened>`.
4. Expected: `<what should happen>`.

## Rule snapshot checklist

Before escalation, record:

- the app rule expected to trigger
- the domain rule expected to trigger (if any)
- any broad or overlapping rules

## Evidence to attach

- screenshot of relevant rule settings
- short screen recording
- exact in-app error text

Avoid sharing sensitive personal data.

## Minimal validation before contacting support

1. Restart LinguaX.
2. Test one simplified rule.
3. Re-test original scenario.

If issue persists, send the collected diagnostics.

## Feedback reward policy

If your feedback is accepted and shipped, LinguaX will grant a 1-year license.

## Related docs

- [Mouse Issues](/docs/troubleshooting/mouse-issues)
- [Common Issues](/docs/troubleshooting/common-issues)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Conflicts with Other Tools](/docs/troubleshooting/conflicts-with-other-tools)
