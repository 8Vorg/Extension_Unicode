import type {
  CombiningModifier,
  LetterSpacingMode,
  NumberStyle,
  WordSpaceMode,
} from "./charsets";

export interface ExtensionConfig {
  enabled: boolean;
  charset: string;
  letterSpacing: LetterSpacingMode;
  spaceMode: WordSpaceMode;
  customSpace: string;
  numberStyle: NumberStyle;
  convertPunctuation: boolean;
  combiningModifier: CombiningModifier;
  reverseUpsideDown: boolean;
  convertPaste: boolean;
  smartBackspace: boolean;
  showHudCounter: boolean;
  hudLimit: number;
  pausedHosts: string[];
}

export const DEFAULT_CONFIG: ExtensionConfig = {
  enabled: true,
  charset: "regional",
  letterSpacing: "standard",
  spaceMode: "double",
  customSpace: " ⚡ ",
  numberStyle: "keycap",
  convertPunctuation: true,
  combiningModifier: "none",
  reverseUpsideDown: false,
  convertPaste: true,
  smartBackspace: true,
  showHudCounter: true,
  hudLimit: 200,
  pausedHosts: [],
};

export const HUD_LIMITS = [200, 280, 500, 2000] as const;

export interface PresetDefinition {
  id: string;
  label: string;
  patch: Partial<ExtensionConfig>;
}

export const PRESETS: readonly PresetDefinition[] = [
  {
    id: "yt_flush",
    label: "YouTube Flush (No Flags)",
    patch: {
      charset: "regional",
      letterSpacing: "zwsp",
      spaceMode: "single",
      numberStyle: "keycap",
      combiningModifier: "none",
      hudLimit: 200,
    },
  },
  {
    id: "yt_spaced",
    label: "YouTube Classic Spaced",
    patch: {
      charset: "regional",
      letterSpacing: "standard",
      spaceMode: "double",
      numberStyle: "keycap",
      combiningModifier: "none",
      hudLimit: 200,
    },
  },
  {
    id: "bold_sans",
    label: "Bold Sans Clean",
    patch: {
      charset: "math_bold_sans",
      letterSpacing: "none",
      spaceMode: "single",
      numberStyle: "math_bold",
      combiningModifier: "none",
    },
  },
  {
    id: "gothic",
    label: "Gothic Fraktur",
    patch: {
      charset: "bold_fraktur",
      letterSpacing: "none",
      spaceMode: "single",
      numberStyle: "plain",
      combiningModifier: "none",
    },
  },
  {
    id: "vaporwave",
    label: "Vaporwave Fullwidth",
    patch: {
      charset: "fullwidth",
      letterSpacing: "none",
      spaceMode: "single",
      numberStyle: "fullwidth",
      combiningModifier: "none",
    },
  },
  {
    id: "runic",
    label: "Elder Futhark Runic",
    patch: {
      charset: "elder_futhark",
      letterSpacing: "none",
      spaceMode: "single",
      numberStyle: "plain",
      combiningModifier: "none",
    },
  },
];

export async function loadConfig(): Promise<ExtensionConfig> {
  const stored = await chrome.storage.local.get(null);
  return { ...DEFAULT_CONFIG, ...stored } as ExtensionConfig;
}

export async function saveConfig(patch: Partial<ExtensionConfig>): Promise<void> {
  await chrome.storage.local.set(patch);
}
