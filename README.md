---
title: ChatGPT Save as PDF
---

# ChatGPT Save as PDF

## Table of Contents

- [Description](#description)
- [Problem](#problem)
- [Solution](#solution)
- [Approach](#approach)
- [Installation](#installation)
- [Verification](#verification)
- [Security requirements](#security-requirements)
- [Privacy](#privacy)
- [Limitations](#limitations)

## Description

Manifest V3 Chrome extension that adds a `Save as PDF` button to ChatGPT conversations on `chatgpt.com` and `chat.openai.com`.

## Problem

Browser print export is manual and usually captures ChatGPT UI noise: sidebar, composer, floating actions, dark theme artifacts, and clipped code blocks.

## Solution

The content script adds a button near ChatGPT's `Share` control, prepares a light print-only copy of the current conversation, and asks the background service worker to save it as PDF through Chrome DevTools Protocol.

## Approach

- No npm, bundler, or external service.
- `contentScript.js` watches ChatGPT SPA changes, inserts the button, autoscrolls the chat, collects messages, and builds temporary print markup.
- `background.js` validates the sender domain, attaches `chrome.debugger` to the current tab, calls `Page.printToPDF`, downloads the generated PDF, and detaches in `finally`.
- `options.html` stores the local `Preview only` setting in `chrome.storage.local`.
- PDF filenames use `chatgpt-{chat-title}-{YYYY-MM-DD-HHmm}.pdf`.

## Installation

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select this directory.
5. Open or reload a ChatGPT conversation.

Chrome will show a strong permission warning because the extension uses `debugger`. That permission is required for direct PDF download without the print dialog.

Use the extension options page to enable `Preview only` when you want to inspect the prepared export page without saving a PDF.

## Verification

- Check that `Save as PDF` appears near `Share` after initial load.
- Navigate between chats without reloading and check that the button remains available.
- Export short and long chats.
- Export chats with code, tables, links, and uploaded images.
- Confirm that the PDF has a header, no sidebar/composer, selectable text, wrapped code, and readable tables.
- Check an error path with no visible chat messages: the button should show an error and then recover.

## Security requirements

- Printed `Source` URLs must include only `origin + pathname`; query strings, hashes, usernames, and passwords are not printed.
- Printed links must keep only safe `http`/`https` targets and must remove tracking, OAuth, session, signed URL, AWS `x-amz-*`, Google `x-goog-*`, Microsoft `x-ms-*`, and Azure SAS parameters from query strings and hash parameters.
- Unsafe link targets such as `javascript:`, `data:`, `blob:`, extension URLs, and unparsable URLs must not remain clickable in the export DOM.
- Exported DOM clones must remove inline event handlers, `srcdoc`, and link-only attributes that can leak navigation intent or trigger extra requests: `ping`, `target`, `download`, and `referrerpolicy`.
- Export must start only from a trusted user click, not from a page-triggered synthetic `.click()`.
- Conversation data must not be sent to external services and must not be written to extension storage. Storage is limited to the existing local `Preview only` boolean.
- The `debugger` permission is an accepted tradeoff for direct PDF download through `Page.printToPDF`. The background worker validates the sender domain and detaches the debugger in `finally`.

## Privacy

Conversation data is not sent to external services and is not written to extension storage. During export it exists only in temporary page DOM and in the PDF data returned by Chrome. Extension storage only keeps the `Preview only` boolean setting.

## Limitations

- The extension is intended for local unpacked use, not Chrome Web Store distribution.
- ChatGPT DOM changes can break toolbar placement or message extraction.
- Direct PDF download depends on `chrome.debugger`; it can fail if another debugger is attached to the tab.
