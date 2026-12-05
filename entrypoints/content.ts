import { DEFAULT_CONFIG, loadConfig, type ExtensionConfig } from "../lib/config";
import { countMetrics, transformChar, transformString } from "../lib/transformer";

const ALLOWED_INPUT_TYPES = new Set(["text", "search", "url", "tel"]);
const NAVIGATION_KEYS = new Set([
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
  "PageUp",
  "PageDown",
]);

export default defineContentScript({
  matches: ["<all_urls>"],
  allFrames: true,
  runAt: "document_start",
  main() {
    let config: ExtensionConfig = { ...DEFAULT_CONFIG };
    const insertionHistory = new WeakMap<EventTarget, number[]>();
    let hudHost: HTMLDivElement | null = null;
    let hudBox: HTMLDivElement | null = null;

    function isHostPaused(): boolean {
      const host = window.location.hostname.toLowerCase();
      if (!host || !Array.isArray(config.pausedHosts)) return false;
      return config.pausedHosts.some((p) => {
        const clean = p.trim().toLowerCase();
        return clean.length > 0 && (host === clean || host.endsWith(`.${clean}`));
      });
    }

    function isActive(): boolean {
      return config.enabled && !isHostPaused();
    }

    function resolveTarget(e: Event): HTMLElement | null {
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      const raw = (path[0] ?? e.target) as Node | null;
      if (!raw || !(raw instanceof HTMLElement)) return null;
      return raw;
    }

    function isEditableTarget(el: HTMLElement | null): boolean {
      if (!el) return false;
      if (el.isContentEditable) return true;
      if (el.tagName === "TEXTAREA") {
        const ta = el as HTMLTextAreaElement;
        return !ta.readOnly && !ta.disabled;
      }
      if (el.tagName === "INPUT") {
        const inp = el as HTMLInputElement;
        const type = (inp.type || "text").toLowerCase();
        return ALLOWED_INPUT_TYPES.has(type) && !inp.readOnly && !inp.disabled;
      }
      return false;
    }

    function recordInsertion(el: EventTarget, codepoints: number): void {
      let stack = insertionHistory.get(el);
      if (!stack) {
        stack = [];
        insertionHistory.set(el, stack);
      }
      stack.push(codepoints);
      if (stack.length > 200) stack.shift();
    }

    function clearHistory(el: EventTarget | null): void {
      if (!el) return;
      const stack = insertionHistory.get(el);
      if (stack) stack.length = 0;
    }

    function insertTextAtCursor(el: HTMLElement, text: string): void {
      try {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          const input = el as HTMLInputElement | HTMLTextAreaElement;
          const start = input.selectionStart ?? input.value.length;
          const end = input.selectionEnd ?? input.value.length;
          input.setRangeText(text, start, end, "end");
          input.dispatchEvent(
            new InputEvent("input", { bubbles: true, data: text, inputType: "insertText" }),
          );
        } else if (el.isContentEditable) {
          const ok = document.execCommand("insertText", false, text);
          if (!ok) {
            const sel = window.getSelection();
            if (sel && sel.rangeCount > 0) {
              const range = sel.getRangeAt(0);
              range.deleteContents();
              range.insertNode(document.createTextNode(text));
              range.collapse(false);
              el.dispatchEvent(new InputEvent("input", { bubbles: true }));
            }
          }
        }
        recordInsertion(el, [...text].length);
        updateHud(el);
      } catch (err) {
        console.debug("[UnicodeKB] insertTextAtCursor error:", err);
      }
    }

    function handleSmartBackspace(el: HTMLElement, e: KeyboardEvent): boolean {
      const stack = insertionHistory.get(el);
      if (!stack || stack.length === 0) return false;

      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        const input = el as HTMLInputElement | HTMLTextAreaElement;
        if (input.selectionStart !== input.selectionEnd) {
          stack.length = 0;
          return false;
        }
      } else if (el.isContentEditable) {
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed) {
          stack.length = 0;
          return false;
        }
      }

      const codepointsToDelete = stack.pop();
      if (!codepointsToDelete || codepointsToDelete <= 1) return false;

      e.preventDefault();
      e.stopPropagation();

      try {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          const input = el as HTMLInputElement | HTMLTextAreaElement;
          const pos = input.selectionStart ?? input.value.length;
          const before = [...input.value.slice(0, pos)];
          const after = input.value.slice(pos);
          before.splice(Math.max(0, before.length - codepointsToDelete), codepointsToDelete);
          const nextBefore = before.join("");
          input.value = nextBefore + after;
          input.setSelectionRange(nextBefore.length, nextBefore.length);
          input.dispatchEvent(
            new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" }),
          );
        } else if (el.isContentEditable) {
          const sel = window.getSelection();
          if (sel && typeof sel.modify === "function") {
            for (let i = 0; i < codepointsToDelete; i++) {
              sel.modify("extend", "backward", "character");
            }
            document.execCommand("delete", false, undefined);
          }
        }
        updateHud(el);
        return true;
      } catch (err) {
        console.debug("[UnicodeKB] handleSmartBackspace error:", err);
        return false;
      }
    }

    function ensureHud(): HTMLDivElement {
      if (hudBox) return hudBox;
      hudHost = document.createElement("div");
      hudHost.setAttribute("data-unicode-kb-hud", "true");
      const shadow = hudHost.attachShadow({ mode: "open" });
      hudBox = document.createElement("div");
      hudBox.style.cssText = `
        position: fixed;
        bottom: 10px;
        right: 10px;
        z-index: 2147483647;
        background: rgba(17, 24, 39, 0.94);
        color: #10B981;
        border: 1px solid #374151;
        border-radius: 6px;
        padding: 4px 9px;
        font: 600 11px/1.3 system-ui, -apple-system, sans-serif;
        pointer-events: none;
        display: none;
        box-shadow: 0 2px 8px rgba(0,0,0,0.45);
      `;
      shadow.appendChild(hudBox);
      document.documentElement.appendChild(hudHost);
      return hudBox;
    }

    function getElementText(el: HTMLElement): string {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        return (el as HTMLInputElement | HTMLTextAreaElement).value || "";
      }
      return el.innerText || el.textContent || "";
    }

    function updateHud(el: HTMLElement): void {
      if (!isActive() || !config.showHudCounter) {
        if (hudBox) hudBox.style.display = "none";
        return;
      }
      const box = ensureHud();
      const { codepoints, utf16 } = countMetrics(getElementText(el));
      const limit = config.hudLimit || 200;
      const warnAt = Math.floor(limit * 0.875);

      box.style.display = "block";
      box.style.color = codepoints > limit ? "#EF4444" : codepoints > warnAt ? "#F59E0B" : "#10B981";
      box.textContent = `[${config.charset.toUpperCase()}] ${codepoints}/${limit} (UTF-16: ${utf16})`;
    }

    function updateHudVisibility(): void {
      if (!isActive() || !config.showHudCounter) {
        if (hudBox) hudBox.style.display = "none";
        return;
      }
      const active = document.activeElement;
      if (active instanceof HTMLElement && isEditableTarget(active)) {
        updateHud(active);
      }
    }

    void loadConfig().then((loaded) => {
      config = loaded;
      updateHudVisibility();
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;
      for (const [key, val] of Object.entries(changes)) {
        (config as unknown as Record<string, unknown>)[key] = val.newValue;
      }
      updateHudVisibility();
    });

    window.addEventListener(
      "keydown",
      (e) => {
        if (!isActive()) return;
        if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;

        const target = resolveTarget(e);
        if (!isEditableTarget(target) || !target) return;

        if (NAVIGATION_KEYS.has(e.key)) {
          clearHistory(target);
          return;
        }

        if (e.key === "Backspace" && config.smartBackspace) {
          if (handleSmartBackspace(target, e)) return;
        }

        if (e.key.length === 1) {
          const transformed = transformChar(e.key, config);
          if (transformed !== e.key) {
            e.preventDefault();
            e.stopPropagation();
            insertTextAtCursor(target, transformed);
          }
        }
      },
      true,
    );

    window.addEventListener(
      "paste",
      (e) => {
        if (!isActive() || !config.convertPaste) return;
        const target = resolveTarget(e);
        if (!isEditableTarget(target) || !target) return;

        const rawText = e.clipboardData?.getData("text/plain");
        if (!rawText) return;

        e.preventDefault();
        e.stopPropagation();
        const transformed = transformString(rawText, config);
        insertTextAtCursor(target, transformed);
      },
      true,
    );

    window.addEventListener(
      "mousedown",
      (e) => {
        const target = resolveTarget(e);
        if (isEditableTarget(target)) clearHistory(target);
      },
      true,
    );

    window.addEventListener(
      "focusin",
      (e) => {
        const target = resolveTarget(e);
        if (target && isEditableTarget(target)) updateHud(target);
      },
      true,
    );

    window.addEventListener(
      "focusout",
      (e) => {
        clearHistory(resolveTarget(e));
      },
      true,
    );

    window.addEventListener(
      "input",
      (e) => {
        const target = resolveTarget(e);
        if (target && isEditableTarget(target)) updateHud(target);
      },
      true,
    );
  },
});
