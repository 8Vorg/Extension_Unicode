# Privacy Policy — Unicode Live Keyboard

**Last Updated:** 2026-12-05

Unicode Live Keyboard ("the Extension") is designed to operate entirely locally within your browser.

## Data Collection & Storage
- **No Personal Data Collected:** The Extension does not collect, log, transmit, or sell any personally identifiable information, keystrokes, website content, browsing history, or user activity.
- **Local Settings Only:** Your selected font set, spacing preferences, preset choices, and paused domain list are stored locally in your browser via `chrome.storage.local` and never leave your device.
- **No Remote Code or Analytics:** All character transformation logic runs offline inside the extension bundle. No external network requests are made.

## Permissions
- `storage`: Used solely to persist your keyboard preferences and paused domain list locally.
- `activeTab` & `scripting`: Used solely to inject the local keyboard transformation script into your currently active tab (and its embedded frames) when you open the popup or press `Alt+Shift+U`. No broad `<all_urls>` host permissions are requested.

## Contact
- Support & Issues: https://github.com/8Vorg/Extension_Unicode/issues
- Contact Email: app.admin@8-v.org
