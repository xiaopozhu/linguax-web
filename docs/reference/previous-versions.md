---
title: Previous Versions & Release Archive
sidebar_label: Previous versions
description: "Download previous Stable and Beta builds of LinguaX for macOS directly from the live Sparkle archive, plus clean downgrade steps without losing your settings."
image: /img/linguax-mouse.png
keywords:
  - linguax previous versions
  - linguax old versions download
  - downgrade linguax mac
  - linguax release archive
---

import ReleaseArchive from '@site/src/components/ReleaseArchive';

# Previous Versions & Release Archive

Need to roll back after testing a beta build, verify behavior on an older macOS release, or grab a specific Stable version? The table below loads every signed and notarized `.zip` currently published in LinguaX's official Sparkle feed.

## Published builds

Filter by **Stable** or **Beta** to download the exact build you need, and check the [Changelog](/docs/reference/changelog) to see what changed in each release.

<ReleaseArchive />

:::tip Looking for an even older build?
The Sparkle feed above keeps recent Stable and Beta releases so auto-updates stay fast. If you need a specific archived version that is no longer listed, email **[hello@linguax.app](mailto:hello@linguax.app)** with the version number and your macOS version and I will send the signed `.zip` directly.
:::

## How to downgrade cleanly without losing settings

Your rules, keyboard shortcuts, and mouse configurations live in local storage (and optional iCloud sync), separate from the `.app` bundle itself — so rolling back takes under a minute:

1. *(Recommended when rolling back from 6000 Beta to 5200 Stable)* Open **Mouse → Export** to save a quick backup of your mouse mappings to `~/Downloads`.
2. **Quit LinguaX** completely from the menu bar icon (or `⌘Q` while the settings window is focused).
3. Download your target `.zip` from the table above and extract `LinguaX.app` (~10 MB).
4. Drag the extracted `LinguaX.app` into `/Applications` and choose **Replace**.
5. Launch LinguaX from `/Applications`.
6. Open **General → General** and temporarily turn off **Automatic Updates** if you do not want Sparkle to prompt you back to the latest build right away.

:::note Permissions after replacing the app
Because every LinguaX release is signed with the same Developer ID, macOS normally preserves your **Accessibility** and **Input Monitoring** grants across upgrades and downgrades. If a button or scroll rule stops responding after switching builds, open **General → Permissions** to verify both show **Granted** (or re-add `/Applications/LinguaX.app` per [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)).
:::

## Stable vs Beta channel

- **Stable** (such as `2025.12.6100`) — recommended default channel for daily use; `/download` and Homebrew Cask always deliver the latest Stable build.
- **Beta** — early-access previews when a newer beta build is ahead of Stable. When a beta cycle graduates to Stable, active beta links automatically return to Stable, while historical builds remain available in the table above. You can switch between channels at any time by replacing `/Applications/LinguaX.app`.

If a regression in a new build forced you to downgrade, please send a quick bundle from **General → Support → Diagnostics Center** to **[hello@linguax.app](mailto:hello@linguax.app)** — I read every report personally, and accepted bug fixes earn a **1-year license**.

## Related docs

- [Download Latest LinguaX](/download)
- [Changelog](/docs/reference/changelog)
- [Installation](/docs/getting-started/installation)
- [Backup and Restore](/docs/reference/backup-and-restore)
- [Logs and Diagnostics](/docs/troubleshooting/logs-and-diagnostics)
