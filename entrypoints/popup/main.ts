import { CHARSETS, type CharsetCategory } from "../../lib/charsets";
import {
  DEFAULT_CONFIG,
  loadConfig,
  PRESETS,
  saveConfig,
  type ExtensionConfig,
} from "../../lib/config";
import { countMetrics, transformString } from "../../lib/transformer";

const CATEGORY_LABELS: Record<CharsetCategory, string> = {
  emoji: "Emoji & Block Indicators",
  mathematical: "Mathematical & Typographic",
  international: "International & Stylized",
};

const CHECKBOX_FIELDS = [
  "enabled",
  "convertPunctuation",
  "convertPaste",
  "smartBackspace",
  "showHudCounter",
  "reverseUpsideDown",
] as const;

const SELECT_FIELDS = [
  "charset",
  "letterSpacing",
  "spaceMode",
  "numberStyle",
  "combiningModifier",
  "hudLimit",
] as const;

let currentConfig: ExtensionConfig = { ...DEFAULT_CONFIG };

async function activateOnCurrentTab(): Promise<boolean> {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return false;
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: ["keyboard.js"],
    });
    return true;
  } catch {
    return false;
  }
}

function populateSelects(): void {
  const presetEl = document.getElementById("preset") as HTMLSelectElement;
  for (const p of PRESETS) {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.label;
    presetEl.appendChild(opt);
  }

  const charsetEl = document.getElementById("charset") as HTMLSelectElement;
  const categories: CharsetCategory[] = ["emoji", "mathematical", "international"];
  for (const cat of categories) {
    const group = document.createElement("optgroup");
    group.label = CATEGORY_LABELS[cat];
    for (const cs of CHARSETS.filter((c) => c.category === cat)) {
      const opt = document.createElement("option");
      opt.value = cs.id;
      opt.textContent = cs.label;
      group.appendChild(opt);
    }
    charsetEl.appendChild(group);
  }
}

function toggleCustomVisibility(): void {
  const wrap = document.getElementById("customSpaceWrap");
  const spaceMode = document.getElementById("spaceMode") as HTMLSelectElement;
  if (!wrap) return;
  wrap.classList.toggle("hidden", spaceMode.value !== "custom");
}

function applyConfigToUi(cfg: ExtensionConfig): void {
  for (const id of CHECKBOX_FIELDS) {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) el.checked = Boolean(cfg[id]);
  }
  for (const id of SELECT_FIELDS) {
    const el = document.getElementById(id) as HTMLSelectElement | null;
    if (el) el.value = String(cfg[id]);
  }
  const customSpaceEl = document.getElementById("customSpace") as HTMLInputElement | null;
  if (customSpaceEl) customSpaceEl.value = cfg.customSpace;

  const pausedEl = document.getElementById("pausedHosts") as HTMLInputElement | null;
  if (pausedEl) pausedEl.value = (cfg.pausedHosts ?? []).join(", ");

  toggleCustomVisibility();
  updateSandbox();
}

function updateSandbox(): void {
  const inputEl = document.getElementById("sandboxInput") as HTMLTextAreaElement;
  const outputEl = document.getElementById("sandboxOutput") as HTMLTextAreaElement;
  const countEl = document.getElementById("sandboxCount") as HTMLDivElement;

  const transformed = transformString(inputEl.value, currentConfig);
  outputEl.value = transformed;

  const { codepoints, utf16 } = countMetrics(transformed);
  const limit = currentConfig.hudLimit || 200;
  countEl.textContent = `${codepoints} / ${limit} chars (UTF-16: ${utf16})`;
  countEl.style.color = codepoints > limit ? "#EF4444" : "#94A3B8";
}

document.addEventListener("DOMContentLoaded", async () => {
  populateSelects();
  currentConfig = await loadConfig();
  applyConfigToUi(currentConfig);
  if (currentConfig.enabled) {
    void activateOnCurrentTab();
  }

  for (const id of CHECKBOX_FIELDS) {
    const el = document.getElementById(id) as HTMLInputElement | null;
    el?.addEventListener("change", () => {
      const patch = { [id]: el.checked } as Partial<ExtensionConfig>;
      currentConfig = { ...currentConfig, ...patch };
      void saveConfig(patch);
      if (id === "enabled" && el.checked) {
        void activateOnCurrentTab();
      }
      updateSandbox();
    });
  }

  const activateBtn = document.getElementById("activateBtn") as HTMLButtonElement | null;
  activateBtn?.addEventListener("click", async () => {
    const ok = await activateOnCurrentTab();
    const prev = activateBtn.textContent;
    activateBtn.textContent = ok ? "Active!" : "Restricted";
    setTimeout(() => {
      activateBtn.textContent = prev;
    }, 1400);
  });

  for (const id of SELECT_FIELDS) {
    const el = document.getElementById(id) as HTMLSelectElement | null;
    el?.addEventListener("change", () => {
      const val = id === "hudLimit" ? Number(el.value) : el.value;
      const patch = { [id]: val } as Partial<ExtensionConfig>;
      currentConfig = { ...currentConfig, ...patch };
      void saveConfig(patch);
      if (id === "spaceMode") toggleCustomVisibility();
      updateSandbox();
    });
  }

  const customSpaceEl = document.getElementById("customSpace") as HTMLInputElement;
  customSpaceEl.addEventListener("input", () => {
    currentConfig = { ...currentConfig, customSpace: customSpaceEl.value };
    void saveConfig({ customSpace: customSpaceEl.value });
    updateSandbox();
  });

  const pausedEl = document.getElementById("pausedHosts") as HTMLInputElement;
  pausedEl.addEventListener("change", () => {
    const hosts = pausedEl.value
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    currentConfig = { ...currentConfig, pausedHosts: hosts };
    void saveConfig({ pausedHosts: hosts });
  });

  const presetEl = document.getElementById("preset") as HTMLSelectElement;
  presetEl.addEventListener("change", () => {
    const found = PRESETS.find((p) => p.id === presetEl.value);
    if (!found) return;
    currentConfig = { ...currentConfig, ...found.patch };
    void saveConfig(found.patch);
    applyConfigToUi(currentConfig);
  });

  const sandboxInput = document.getElementById("sandboxInput") as HTMLTextAreaElement;
  sandboxInput.addEventListener("input", updateSandbox);

  const copyBtn = document.getElementById("copyBtn") as HTMLButtonElement;
  copyBtn.addEventListener("click", async () => {
    const outputEl = document.getElementById("sandboxOutput") as HTMLTextAreaElement;
    if (!outputEl.value) return;
    await navigator.clipboard.writeText(outputEl.value);
    const prev = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1200);
  });
});
