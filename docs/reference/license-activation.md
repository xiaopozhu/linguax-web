---
title: License Activation
description: "Activate your LinguaX Lifetime license in General → About & License, manage your 3-Mac device allowance, release a slot, and fix activation issues."
keywords:
  - linguax license activation
  - linguax activate license
  - linguax 3 devices
  - linguax deactivate mac
---

# License Activation

Use this guide to activate your LinguaX Lifetime license after purchase, move a license to a new Mac, or troubleshoot activation errors.

## Before you start

- Update LinguaX to the latest release (via **General → General → Automatic Updates** or [Download](/download)).
- Confirm your Mac has an active internet connection (required for activation and periodic 24-hour license checks).
- Have your purchase email and license key / order details handy from your checkout receipt.

## Activate your license

1. Open LinguaX and go to **General → About & License** in the left sidebar.
2. Click the activation option and enter your purchase email / license details.
3. Confirm activation — the license card updates immediately with your **Email**, **Purchased** date, and active status.

```mermaid
flowchart TD
    P[Purchase Lifetime License<br/>keep checkout email] --> A[Open General → About & License]
    A --> E[Enter purchase details]
    E --> V{Activated?}
    V -- Yes --> S[Active — uses 1 of 3 Mac slots]
    V -- No --> R[Check spelling · network · latest build]
    R --> A
    S -. replacing a Mac .-> D[Deactivate old Mac in About & License]
    D --> A
```

## Managing your 3-device allowance

One **$9.9 one-time Lifetime license** activates on **up to 3 Macs** simultaneously with no subscription or renewal fees.

### Activate on a 2nd or 3rd Mac
1. Install LinguaX on the additional Mac.
2. Open **General → About & License** and enter the **same purchase details**.
3. The Mac claims one of your 3 available slots immediately (and iCloud sync can restore your rules automatically — see [Backup and Restore](/docs/reference/backup-and-restore)).

### Release a device slot
If you have reached all 3 slots and are replacing or selling a Mac:
1. On the Mac you are retiring, open **General → About & License** and deactivate / sign out of the license. The slot frees up immediately.
2. **Old Mac wiped, lost, or inaccessible?** Email **[hello@linguax.app](mailto:hello@linguax.app)** with your purchase email and order reference so we can release the old slot manually.

## License validation & AIx note

- **Periodic validation:** LinguaX re-validates license status roughly every **24 hours** when online; brief offline work sessions continue normally.
- **AIx access:** Using **AIx** requires an active LinguaX license (trial or Lifetime). Hosted **LinguaX AI** uses points separately from the $9.9 app license, while **Your API** connects directly to your own endpoint with zero LinguaX points.

## If activation fails

1. Double-check for typos or leading/trailing spaces in your purchase email or key.
2. Confirm no firewall or proxy is blocking LinguaX's activation check.
3. Update to the latest build, quit and reopen LinguaX, and retry once.

Still failing? Email **[hello@linguax.app](mailto:hello@linguax.app)** with your LinguaX version, macOS version, purchase email, and the exact error message shown on screen.

## Related docs

- [Trial vs Lifetime](/docs/reference/trial-vs-lifetime)
- [Refunds and Invoice](/docs/reference/refunds-and-invoice)
- [Backup and Restore](/docs/reference/backup-and-restore)
- [General FAQ](/docs/reference/faq-general)
