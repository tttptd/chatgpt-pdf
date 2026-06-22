const MESSAGE_TYPE = "CHATGPT_PDF_EXPORT";
const ALLOWED_HOSTS = new Set(["chatgpt.com", "chat.openai.com"]);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.type !== MESSAGE_TYPE) {
    return false;
  }

  exportCurrentTab(message, sender)
    .then(() => sendResponse({ ok: true }))
    .catch((error) => sendResponse({ ok: false, error: getErrorMessage(error) }));

  return true;
});

async function exportCurrentTab(message, sender) {
  if (!isAllowedSender(sender)) {
    throw new Error("Export is allowed only on ChatGPT pages.");
  }

  const tabId = sender.tab && sender.tab.id;
  if (typeof tabId !== "number") {
    throw new Error("Cannot resolve the current tab.");
  }

  const filename = sanitizeFilename(message.filename || "chatgpt-conversation.pdf");
  const debuggee = { tabId };
  let attached = false;

  try {
    // debugger оставлен осознанно ради прямого PDF download; риск ограничен проверкой sender-домена и detach в finally.
    await attachDebugger(debuggee);
    attached = true;

    const result = await sendDebuggerCommand(debuggee, "Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      landscape: false,
      marginTop: 0.39,
      marginRight: 0.39,
      marginBottom: 0.39,
      marginLeft: 0.39
    });

    if (!result || !result.data) {
      throw new Error("Chrome did not return PDF data.");
    }

    await downloadPdf(filename, result.data);
  } finally {
    if (attached) {
      await detachDebugger(debuggee).catch(() => undefined);
    }
  }
}

function isAllowedSender(sender) {
  const senderUrl = sender.url || (sender.tab && sender.tab.url) || sender.origin;
  if (!senderUrl) {
    return false;
  }

  try {
    const url = new URL(senderUrl);
    return url.protocol === "https:" && ALLOWED_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function attachDebugger(debuggee) {
  return new Promise((resolve, reject) => {
    chrome.debugger.attach(debuggee, "1.3", () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }

      resolve();
    });
  });
}

function detachDebugger(debuggee) {
  return new Promise((resolve, reject) => {
    chrome.debugger.detach(debuggee, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }

      resolve();
    });
  });
}

function sendDebuggerCommand(debuggee, command, params) {
  return new Promise((resolve, reject) => {
    chrome.debugger.sendCommand(debuggee, command, params, (result) => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }

      resolve(result);
    });
  });
}

function downloadPdf(filename, base64Pdf) {
  return new Promise((resolve, reject) => {
    chrome.downloads.download(
      {
        url: `data:application/pdf;base64,${base64Pdf}`,
        filename,
        conflictAction: "uniquify",
        saveAs: false
      },
      () => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }

        resolve();
      }
    );
  });
}

function sanitizeFilename(filename) {
  const fallback = "chatgpt-conversation.pdf";
  const normalized = String(filename)
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/-+/g, "-")
    .trim();

  if (!normalized) {
    return fallback;
  }

  return normalized.toLowerCase().endsWith(".pdf") ? normalized : `${normalized}.pdf`;
}

function getErrorMessage(error) {
  if (error && typeof error.message === "string" && error.message.trim()) {
    return error.message;
  }

  return "Unknown export error.";
}
