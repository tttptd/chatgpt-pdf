const PREVIEW_ONLY_STORAGE_KEY = "previewOnly";
const DEFAULT_PREVIEW_ONLY = false;

const previewOnly = document.getElementById("previewOnly");
const status = document.getElementById("status");
let statusTimer = 0;

chrome.storage.local.get({ [PREVIEW_ONLY_STORAGE_KEY]: DEFAULT_PREVIEW_ONLY }, (items) => {
  previewOnly.checked = Boolean(items[PREVIEW_ONLY_STORAGE_KEY]);
});

previewOnly.addEventListener("change", () => {
  chrome.storage.local.set({ [PREVIEW_ONLY_STORAGE_KEY]: previewOnly.checked }, () => {
    const error = chrome.runtime.lastError;
    if (error) {
      showStatus(error.message || "Settings were not saved.", true);
      return;
    }

    showStatus("Saved.");
  });
});

function showStatus(message, isError = false) {
  window.clearTimeout(statusTimer);
  status.textContent = message;
  status.style.color = isError ? "#b42318" : "#0f5132";
  statusTimer = window.setTimeout(() => {
    status.textContent = "";
  }, 1400);
}
