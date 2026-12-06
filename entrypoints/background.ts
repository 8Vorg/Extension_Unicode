import { DEFAULT_CONFIG } from "../lib/config";

async function syncBadge(enabled?: boolean): Promise<void> {
  try {
    const state =
      enabled !== undefined
        ? enabled
        : Boolean((await chrome.storage.local.get("enabled")).enabled ?? DEFAULT_CONFIG.enabled);
    await chrome.action.setBadgeText({ text: state ? "ON" : "OFF" });
    await chrome.action.setBadgeBackgroundColor({
      color: state ? "#10B981" : "#6B7280",
    });
  } catch (err) {
    console.debug("[UnicodeKB:BG] syncBadge error:", err);
  }
}

async function injectIntoActiveTab(): Promise<void> {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: ["keyboard.js"],
    });
  } catch (err) {
    console.debug("[UnicodeKB:BG] injectIntoActiveTab skipped:", err);
  }
}

export default defineBackground(() => {
  chrome.runtime.onInstalled.addListener(async () => {
    const existing = await chrome.storage.local.get(null);
    const merged = { ...DEFAULT_CONFIG, ...existing };
    await chrome.storage.local.set(merged);
    await syncBadge(merged.enabled);
  });

  chrome.runtime.onStartup.addListener(async () => {
    await syncBadge();
  });

  chrome.storage.onChanged.addListener(async (changes, area) => {
    if (area === "local" && changes.enabled) {
      await syncBadge(Boolean(changes.enabled.newValue));
    }
  });

  chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "toggle-keyboard") return;
    const { enabled = DEFAULT_CONFIG.enabled } = await chrome.storage.local.get("enabled");
    const nextEnabled = !enabled;
    await chrome.storage.local.set({ enabled: nextEnabled });
    if (nextEnabled) {
      await injectIntoActiveTab();
    }
  });
});
