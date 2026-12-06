import { defineConfig } from "wxt";

export default defineConfig({
  manifest: {
    name: "Unicode Live Keyboard — Symbol & International Fonts",
    description:
      "Type in Regional Indicators, Mathematical, Gothic, Greek, Runic, and 20+ Unicode symbol fonts on any website in real time.",
    version: "1.0.1",
    icons: {
      16: "icon/16.png",
      32: "icon/32.png",
      48: "icon/48.png",
      128: "icon/128.png",
    },
    action: {
      default_title: "Unicode Live Keyboard",
      default_icon: {
        16: "icon/16.png",
        32: "icon/32.png",
        48: "icon/48.png",
        128: "icon/128.png",
      },
    },
    permissions: ["storage", "activeTab", "scripting"],
    commands: {
      "toggle-keyboard": {
        suggested_key: {
          default: "Alt+Shift+U",
          mac: "Alt+Shift+U",
        },
        description: "Toggle Unicode Live Keyboard ON/OFF",
      },
    },
  },
});
