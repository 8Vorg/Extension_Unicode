# Unicode Live Keyboard — Symbol & International Fonts

Real-time Manifest V3 Chrome Extension that transforms keystrokes and pasted text into **23 Unicode & International symbol font sets** (Regional Indicators, Mathematical Bold/Italic/Script/Fraktur/Double-Struck, Monospace, Fullwidth, Small Caps, Faux Cyrillic, Faux Greek, Elder Futhark Runic, Upside-Down, and Superscript) across standard inputs, `<textarea>`, `contenteditable` editors, and Shadow DOM chat boxes (YouTube Live Chat, X, Discord, Twitch).

## Key Features

- **23 Font & Symbol Sets**:
  - **Emoji & Block Indicators**: Regional Indicators (`🇦 🇧 🇨`), Negative Squared (`🅰 🅱 🅲`), Squared Outline (`🄰 🄱 🄲`), Negative Circled (`🅐 🅑 🅒`), Circled Bubble (`Ⓐ ⓑ ⓒ`), Parenthesized (`🄐 ⒝ ⒞`)
  - **Mathematical & Typographic**: Bold Sans, Italic Sans, Bold Italic Sans, Serif Bold, Script/Cursive, Bold Script, Gothic/Fraktur, Bold Gothic/Fraktur, Double-Struck (`𝔸 𝔹 ℂ`), Monospace Typewriter
  - **International & Stylized**: Fullwidth Vaporwave, Small Caps, Faux Cyrillic, Faux Greek, Elder Futhark Runic (`ᚨ ᛒ ᚲ`), Upside-Down Flipped (with optional reverse letter order), Superscript Tiny
- **Anti-Flag Zero-Width Spacing (`\u200B`)**: Prevents adjacent Regional Indicator letters from merging into country flags while rendering flush side-by-side.
- **Custom Word Spacers & Combining Overlays**: Double/Single/Em-Space, Emoji spacers (`⬛`, `🟦`, `▫️`, `👏`), custom spacer string, plus optional underline, double underline, strikethrough, and slash overlays.
- **Number Styles**: Keycap emojis (`0️⃣`–`9️⃣`), Math Bold, Double-Struck, Fullwidth, Circled, or Plain.
- **Smart Backspace**: Deletes an entire transformed glyph + spacer in a single `Backspace` press; resets automatically on cursor movement or click.
- **Isolated Shadow DOM Live HUD Counter**: Tracks codepoints and UTF-16 length against configurable platform limits (`200` YouTube, `280` X, `500` Twitch, `2000` Discord).
- **Quick Presets, Live Test & Copy Sandbox, and Per-Site Pause**: Instant toggle and tab activation via `Alt+Shift+U` or the popup (`activeTab` + `scripting`, zero broad `<all_urls>` host permissions), plus a domain-level pause list.

## Local Development

```bash
npm install
npm run typecheck
npm test
npm run build
npm run zip
```

The compiled Chrome extension bundle is output to `.output/extension-unicode-<version>-chrome.zip`.

## CI/CD & Chrome Web Store

GitHub Actions (`.github/workflows/build-extension.yml`) runs `typecheck`, `vitest`, and `wxt zip` on every push to `main`, uploads the `.zip` artifact, and optionally publishes to the Chrome Web Store when `vars.CWS_AUTO_PUBLISH == 'true'` and CWS OAuth secrets are configured.
