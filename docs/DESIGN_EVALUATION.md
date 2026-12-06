# Design Evaluation & Improvements Over Original Gemini Neon Plan

This document summarizes the architectural review of the initial prototype and the concrete improvements implemented in `Extension_Unicode`.

## 1. Bugs Fixed
| Area | Issue in Original Plan | Fix Implemented |
| :--- | :--- | :--- |
| `double_struck` lowercase | Lowercase `e–i` used Fraktur glyphs instead of Mathematical Double-Struck (`U+1D556`–`U+1D55A`) | Programmatic `range(0x1D552)` + Vitest regression assertions |
| `neg_circled` `F` | Inline string had a surrogate typo requiring a post-hoc array mutation (`upper[5] = ...`) | Programmatic `range(0x1F150)` producing exact `U+1D...` / `U+1F155` codepoints |
| Popup Sandbox | Sandbox `<textarea>` only counted characters and did not transform text | Shared `lib/transformer.ts` powers real-time input -> output transformation + 1-click Copy |
| Shadow DOM Inputs | `e.target` missed elements inside Shadow DOM (e.g., YouTube Live Chat) | `e.composedPath()[0] ?? e.target` target resolution |
| Sensitive Inputs | Risk of transforming `password` or `email` if type changed dynamically | Explicit allowlist (`text`, `search`, `url`, `tel`) + `readOnly`/`disabled` checks |
| Smart Backspace Drift | History stack persisted across mouse clicks, arrow keys, and focus loss | Stack automatically clears on `mousedown`, `focusout`, and navigation keys |
| HUD Style Leakage | Floating HUD injected directly into `document.documentElement` | Isolated inside an `open` Shadow DOM host |
| Unused / Broad Permissions | Declared `activeTab` without using it, and static `<all_urls>` content script triggered CWS Broad Host Permissions delay | Replaced static `<all_urls>` with on-demand `activeTab` + `scripting` injection on `Alt+Shift+U` or popup click (`v1.0.1`) |
| MV3 Service Worker | Badge state not restored on browser startup (`onStartup`) | Added `chrome.runtime.onStartup` + `async`/`await` everywhere |

## 2. Feature & UX Enhancements
- **WXT + TypeScript + Vitest** build pipeline with strict typing and automated unit tests.
- **Expanded from 11 to 23 font/symbol sets** organized into Emoji/Block, Mathematical/Typographic, and International/Stylized categories.
- **Combining Overlays** (underline, double underline, strikethrough, slash) and **6 Number Styles**.
- **Upside-Down Reverse Mode** so flipped sentences read naturally right-to-left.
- **Quick Presets**, **Configurable Platform Limits** (YouTube 200, X 280, Twitch 500, Discord 2000), and **Per-Site Pause**.
