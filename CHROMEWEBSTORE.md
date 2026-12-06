# Chrome Web Store Listing — Unicode Live Keyboard — Symbol & International Fonts

> Last Updated: 2026-12-06
> Extension Item ID: `kjoflhgadnahfnpbfcikljnghingeabf`
> Publisher ID: `7f7f4e09-52ce-40f2-87c6-c719032eebd7`

## Store Listing

**Extension Name** [REQUIRED]
Unicode Live Keyboard — Symbol & International Fonts

**Short Description** [REQUIRED]
Type in Regional Indicators, Mathematical, Gothic, Greek, Runic, and 20+ Unicode symbol fonts on any website in real time.

**Detailed Description** [REQUIRED]
Turn your standard keyboard into a live Unicode and international symbol font keyboard on any website.

Unicode Live Keyboard transforms your keystrokes and pasted text in real time across chat boxes, social media posts, comments, and standard text fields. Toggle it on or off at any time with Alt+Shift+U or from the toolbar popup.

Key features:
- 23 Unicode and international symbol font sets: Regional Indicators, Negative Squared, Squared Outline, Negative Circled, Circled Bubble, Parenthesized, Bold Sans, Italic Sans, Bold Italic Sans, Serif Bold, Script, Bold Script, Gothic Fraktur, Bold Fraktur, Double-Struck, Monospace, Fullwidth Vaporwave, Small Caps, Faux Cyrillic, Faux Greek, Elder Futhark Runic, Upside-Down Flipped, and Superscript.
- Anti-flag zero-width letter spacing so Regional Indicator letters sit flush side-by-side without collapsing into country flags.
- Customizable word spacebar replacements including single space, double space, wide em-space, emoji spacers, or your own custom text.
- Optional combining overlays (underline, double underline, strikethrough, slash) and 6 number styles.
- Smart Backspace removes a full symbol and its spacer in a single keypress.
- Live floating character counter with presets for YouTube Live Chat (200), X (280), Twitch (500), and Discord (2000).
- Built-in Live Test and Copy Sandbox in the popup, Quick Presets, and a Paused Domains list.

Privacy first:
All text transformation runs 100% locally in your browser. Your settings are saved locally, and no keystrokes, page content, or analytics are ever collected or transmitted.

Support and feedback:
https://github.com/8Vorg/Extension_Unicode/issues

**Category** [REQUIRED]
Tools

**Single Purpose** [REQUIRED]
Transforms user-typed and pasted text into selected Unicode and international symbol character sets in real time inside editable web fields.

**Primary Language** [REQUIRED]
English (United States)

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `store-assets/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 PNG (24-bit) | ✅ Ready | `store-assets/screenshot-1-1280x800.png` |
| Screenshot 2 [RECOMMENDED] | 1280×800 PNG (24-bit) | ✅ Ready | `store-assets/screenshot-2-1280x800.png` |
| Small Promo Tile [RECOMMENDED] | 440×280 PNG (24-bit) | ✅ Ready | `store-assets/promo-440x280.png` |

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Stores the user's selected font set, spacing mode, presets, HUD limit, and paused domain list locally in the browser. |
| `activeTab` | permissions | Grants temporary access to the currently active tab only when the user opens the toolbar popup or presses Alt+Shift+U. |
| `scripting` | permissions | Injects the local keyboard transformation script into the active tab (and its embedded frames) on user activation, avoiding broad host permissions. |

## Privacy & Data Use

**Does the extension collect user data?** No

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
https://www.8-v.org/privacy

## Distribution

**Visibility**: Public (or Unlisted)
**Regions**: All regions

## Developer Info

**Publisher Name**: ⋅8·V⋅Org⋅
**Contact Email**: app.admin@8-v.org
**Support URL**: https://github.com/8Vorg/Extension_Unicode/issues
**Homepage URL**: https://github.com/8Vorg/Extension_Unicode

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.1 | 2026-12-06 | Replaced static `<all_urls>` content script with on-demand `activeTab` + `scripting` injection (`Alt+Shift+U` or popup click) to eliminate broad host permissions. | In Review |
| 1.0.0 | 2026-12-05 | Initial release with 23 Unicode/symbol font sets, anti-flag spacing, smart backspace, Shadow DOM HUD, and popup sandbox. | Draft |
