---
title: Installation
description: "Install LinguaX on macOS in under a minute — a ~10 MB native app with no drivers. Install via Homebrew Cask or direct download, plus update and uninstall steps."
keywords:
  - install linguax mac
  - linguax download
  - linguax homebrew cask
  - brew install linguax
  - mac mouse utility install
---

# Installation

LinguaX is a signed and notarized ~10 MB native macOS app. It installs no kernel extensions, vendor drivers, or separate helper daemons — removing it is as clean as dragging the app to the Trash.

Both installation methods deliver the exact same universal binary (Apple Silicon and Intel).

## System requirements

- **macOS 13.0 (Ventura) or later** (macOS 27.3 permission notes are covered in [Permissions on macOS](/docs/troubleshooting/permissions-on-macos#macos-27-3))
- **Apple Silicon** (M-series) or **Intel** Mac
- Network access for download, Sparkle update checks, and license validation
- No vendor drivers or kernel extensions required

## Option 1: Install with Homebrew Cask

If you use [Homebrew](https://brew.sh/), install LinguaX from the official [`homebrew/cask`](https://github.com/Homebrew/homebrew-cask) tap with one command:

```bash
brew install --cask linguax
```

Homebrew downloads the signed `.zip`, verifies its checksum, and moves `LinguaX.app` to `/Applications` automatically.

- **Update:** `brew upgrade --cask linguax` (Homebrew's autobump tracks LinguaX's Sparkle appcast shortly after each release)
- **Uninstall:** `brew uninstall --cask linguax`

## Option 2: Direct download

1. Open the [Download page](/download) and click **Download Free** (or choose the public beta build if you want early access to the latest features).
2. Double-click the downloaded `.zip` archive to extract `LinguaX.app` (~10 MB).
3. Drag `LinguaX.app` into your **Applications** folder. Do **not** launch it directly from `~/Downloads` — macOS App Translocation can interfere with permissions and updates if the app is not in `/Applications`.

## First launch

1. Open **LinguaX** from `/Applications`.
2. Confirm the LinguaX icon appears in the macOS menu bar.
3. Continue to [First Run](/docs/getting-started/first-run) to grant **Accessibility** and **Input Monitoring** and test your first configuration.

:::tip Quiet background startup
Enable **General → General → Launch at Login** so LinguaX starts automatically after sign-in without popping open its settings window. If you prefer a minimal menu bar, toggle off **Show Menu Bar Icon** — LinguaX keeps running, and reopening it from Finder or Spotlight brings the window back.
:::

## Updating LinguaX

- **Built-in updater (Sparkle):** Enable **General → General → Automatic Updates**, or install updates when prompted.
- **Homebrew Cask:** Run `brew upgrade --cask linguax`.
- **Manual replace:** Download the latest build from [Download](/download) — or grab an older Stable/Beta build from [Previous Versions & Release Archive](/docs/reference/previous-versions) — quit LinguaX, and replace `LinguaX.app` in `/Applications`.

All existing mouse mappings, keyboard shortcuts, and input-source rules are preserved across updates (stored locally and optionally synced via iCloud).

## If installation or launch fails

- **"LinguaX is damaged" or Gatekeeper warning:** Re-download the archive from [Download](/download) to rule out a partial download, then move `LinguaX.app` into `/Applications` before opening.
- **Permissions keep resetting after launch:** Make sure you deleted any duplicate copy in `~/Downloads` and are launching strictly from `/Applications/LinguaX.app`.
- **Homebrew cask checksum mismatch right after a release:** Run `brew update && brew install --cask linguax` once Homebrew picks up the new version.

If an issue persists, see [Common Issues](/docs/troubleshooting/common-issues) or contact [hello@linguax.app](mailto:hello@linguax.app).

## Related docs

- [First Run](/docs/getting-started/first-run)
- [Quick Tour](/docs/getting-started/quick-tour)
- [Previous Versions & Release Archive](/docs/reference/previous-versions)
- [How LinguaX Works](/docs/concepts/how-linguax-works)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Backup and Restore](/docs/reference/backup-and-restore)
