---
title: Backup and Restore
description: "Sync your full LinguaX setup automatically across Macs with iCloud (CloudKit), plus one-click Export and Import for mouse mapping files."
keywords:
  - linguax backup
  - linguax icloud sync
  - move linguax to new mac
  - export linguax mouse config
---

# Backup and Restore

LinguaX gives you two complementary ways to keep your configuration safe and portable across Macs:

1. **Automatic iCloud Sync (CloudKit)** for your **entire** LinguaX setup across every Mac signed in to the same Apple Account.
2. **Manual File Export / Import** specifically for **mouse mappings** right inside the **Mouse** workspace — ideal for offline backups, sharing recipes, or restoring a snapshot.

## 1. Automatic iCloud Sync (full setup)

When iCloud is enabled on your Macs, LinguaX stores its configuration in Core Data backed by **iCloud (CloudKit)**:

- Syncs your **App Rules**, **Web Rules**, **Keyboard shortcuts & actions**, and **mouse device configurations** automatically.
- Changes made on Mac A propagate to Mac B in the background with no backup files to manage.

```mermaid
flowchart LR
    A[Mac A<br/>edit rules or mappings] --> IC[(Your Apple iCloud<br/>CloudKit)]
    IC --> B[Mac B<br/>syncs automatically]
    IC -. same Apple Account .-> N[New Mac<br/>restores after first launch]
```

### Moving to a new Mac with iCloud

1. Sign in to the **same Apple Account (iCloud)** on the new Mac and ensure iCloud Drive is enabled.
2. Install and launch LinguaX from `/Applications`, then grant **Accessibility** and **Input Monitoring** in **General → Permissions**.
3. Give iCloud a moment after first launch to pull down your configuration.
4. Activate your license in **General → About & License** (remember each Lifetime license covers up to **3 Macs** — see [License Activation](/docs/reference/license-activation)).

## 2. Export & Import mouse configuration files

Need a local backup file before experimenting with new gestures, or moving mouse mappings to a work Mac on a different Apple Account?

1. Open **Mouse** in the left sidebar and look under **CONFIGURATION** on the left.
2. Click **Export** to save your mouse mapping setup to a file (default folder: `~/Downloads`).
3. On the same or another Mac, click **Import** and choose the saved file.
4. Review the **import preview** and pick either **Merge** (keep existing bindings and add imported ones) or **Overwrite** (replace with the file's mappings).

:::caution Danger Zone: Clear All Configurations
Clicking **Clear All Configurations** under **DANGER ZONE** resets your mouse bindings. Export a quick backup first if you might want to roll back.
:::

## Verification checklist after moving to a new Mac

1. Open **Mouse → Test Gestures** and test your primary side button and smooth scrolling.
2. Switch between two apps with **App Rules** and two browser tabs with **Web Rules**.
3. Trigger one **Keyboard** shortcut (and approve any fresh macOS **Automation** prompt if it runs an AppleScript).
4. Enable **General → General → Launch at Login** if you want LinguaX running on every boot.

## If iCloud sync seems delayed

- Confirm both Macs are signed in to the **same Apple Account**, have network access, and have iCloud Drive enabled in macOS System Settings.
- Quit and reopen LinguaX once to trigger a fresh CloudKit sync pass (large initial syncs on a brand-new Mac can take a few minutes to converge).

## Related docs

- [Installation](/docs/getting-started/installation)
- [First Run](/docs/getting-started/first-run)
- [License Activation](/docs/reference/license-activation)
- [Privacy and Security](/docs/reference/privacy-and-security)
