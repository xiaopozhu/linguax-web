---
title: AIx Text Actions
sidebar_label: Use AIx Text Actions
description: "Translate, polish, proofread, simplify, expand, or summarize selected text on macOS with LinguaX AIx — custom prompts, Your API, and local privacy."
image: /img/linguax-aix-actions.png
keywords:
  - linguax aix
  - macos ai text actions
  - translate selected text mac
  - bring your own api macos
  - polish text mac app
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# AIx Text Actions

**AIx** is LinguaX's dedicated text-action workspace for reading and writing across macOS. Select a paragraph in a supported app, trigger an action, and review a streaming result in a floating window you can move, resize, edit, and copy — without breaking focus or copying text back and forth to a browser tab.

AIx is a focused action tool, not a general-purpose chat window. Text is sent **only when you explicitly invoke an action** and have approved text transfer for your chosen service.

## Workspace layout

Open **AIx** from the left sidebar. It is organized into four views:

| Section | What it does |
| --- | --- |
| **Overview** | Check service status, toggle the selection menu, and run **Quick Test** on sample text. |
| **Actions** | Manage the six built-in actions, create custom prompt actions, and pin/reorder quick actions. |
| **Service** | Choose between **LinguaX AI** and **Your API**, review data transfer terms, configure browser access, and exclude apps. |
| **Activity** | Inspect the last **7 days** of local action metadata (timestamps, actions, status — never text bodies). |

## Built-in and custom actions

AIx ships with **six built-in actions**:

| Action | Best used for |
| --- | --- |
| **Polish** | Improve flow and wording while preserving your original tone. |
| **Proofread** | Fix grammar, spelling, and punctuation without rewriting your voice. |
| **Simplify** | Make dense technical or formal passages easier to scan. |
| **Expand** | Add clarity and structure to rough notes or short drafts. |
| **Translate** | Translate selected text into a fixed language or **Automatic** target. |
| **Summarize** | Condense a long passage or thread into its key points. |

<ThemedImage
  alt={"LinguaX AIx Actions page showing the six built-in text actions, custom actions section, quick-action visibility toggle, and drag-to-reorder list"}
  sources={{
    light: useBaseUrl('/img/linguax-aix-actions.png'),
    dark: useBaseUrl('/img/linguax-aix-actions-dark.png'),
  }}
  width="640"
/>

### Pinning and custom actions

- Toggle **Show in quick actions** on any built-in or custom action to keep it at the top level of the selection menu, and drag handles under **Quick Actions** to set the order. Actions toggled off remain available under **More**.
- Click **+ Add** on the **Actions** page to save a reusable instruction as a **Custom Action** (for example, *"Extract decisions, owners, and open questions as bullet points; leave missing details unspecified"*). You can pin custom actions directly from the editor.

### Language routing for Translate and Summarize

- **Translate** supports either an explicit target language or **Automatic** mode. In Automatic mode, AIx detects the natural language of your selection (ignoring URLs, product names, and Markdown noise) and picks a different target language based on your LinguaX and macOS language preferences.
- **Summarize** lets you choose a fixed output language or match the source automatically.
- Because Automatic detection relies on the selected text, very short snippets or heavily mixed-language passages can still benefit from selecting an explicit target language.

## Using AIx in apps and Quick Test

### Selection menu workflow

1. Enable the selection menu in **AIx → Overview** (requires an active LinguaX license and approved text-transfer consent for the active service).
2. Select text in a supported app. AIx reads the focused selection via macOS Accessibility or authorized browser access — it does **not** watch your clipboard history.
3. Pick a pinned action (or open **More**).
4. Review the streaming output in the floating result window. Formatted responses render headings, lists, code blocks, and tables. Once generation finishes, you can edit the result inline, copy it, or move and resize the window for longer passages.

:::note App compatibility and exclusions
Selection reading depends on what each app exposes to macOS Accessibility or browser access, so not every custom canvas or protected field can be read. To keep the selection menu out of specific apps (such as password managers or terminals), add them to the exclusion list in **AIx → Service**.
:::

### Quick Test

Use **Quick Test** on **AIx → Overview** to paste or type a non-sensitive sample and verify an action before using it across apps.

- Maximum input length is **20,000 characters** per request.
- **Quick Test does not save your test text.**

## Service modes: LinguaX AI vs Your API

Open **AIx → Service** to choose how requests are handled:

| | LinguaX AI | Your API |
| --- | --- | --- |
| **Setup** | Ready to use with an active LinguaX license | Connect your own OpenAI-compatible endpoint and model |
| **Usage billing** | Uses **LinguaX AI points** (separate from the $9.9 app license) | Billed directly by your API provider; uses **zero** LinguaX points |
| **Request routing** | Sent through LinguaX to its AI model provider | Sent **directly** from your Mac to your configured endpoint |
| **Tuning controls** | Managed defaults | Optional **Temperature** and **Top P** controls |
| **Credential storage** | Uses your LinguaX license | API key stored securely in **macOS Keychain** |

:::info License scope
AIx requires an active LinguaX license (trial or Lifetime). The **$9.9 one-time Lifetime license** covers the LinguaX app itself and does **not** include unlimited hosted AI usage — use **LinguaX AI points** or connect **Your API** with your own key.
:::

## Privacy, consent, and Activity

Requests only leave your Mac after explicit per-service consent and travel along one of two routes:

```mermaid
flowchart LR
    S[User selects text &<br/>clicks an AIx action] --> C{Text-transfer consent<br/>approved for active service?}
    C -- No --> B[Selection menu stays disabled]
    C -- Yes --> R{Selected service}
    R -- LinguaX AI --> LA[Sent via LinguaX<br/>to AI provider]
    R -- Your API --> YA[Sent directly to<br/>your endpoint]
    LA --> W[Streaming result window<br/>7-day local metadata only]
    YA --> W
```

- **Explicit consent per service:** Before AIx sends any text, you must review the destination and approve text transfer. Switching to a service without consent — or withdrawing consent — automatically disables the selection menu.
- **No background uploads:** AIx never silently uploads selections or monitors clipboard history.
- **7-day metadata-only Activity:** **AIx → Activity** stores only action metadata locally for **7 days**. Neither the input selection nor the generated result text is stored in the Activity log.
- For full terms and data handling, read the [Privacy Policy](/terms/privacy-policy/) and [AIx Service Addendum](/terms/aix-service-addendum/).

## Troubleshooting AIx

- **Selection menu does not appear:** Confirm the menu is enabled in **AIx → Overview**, text-transfer consent is accepted for the currently selected service in **AIx → Service**, the app is not in your exclusion list, and Accessibility permission is granted ([Permissions on macOS](/docs/troubleshooting/permissions-on-macos)).
- **Selection cannot be read in a browser:** Confirm browser text access is enabled in **AIx → Service** and approve any macOS Automation prompt for that browser.
- **Request fails or input is truncated:** Check that your selection is under **20,000 characters**, your LinguaX license is active, and — in **Your API** mode — your endpoint URL, model name, and API key are valid.

## Related docs

- [Privacy and Security](/docs/reference/privacy-and-security)
- [Permissions on macOS](/docs/troubleshooting/permissions-on-macos)
- [Trial vs Lifetime](/docs/reference/trial-vs-lifetime)
- [Multilingual Workflow](/docs/input-source/multilingual-workflow)
