import {
  CHARSET_MAP,
  COMBINING_MODIFIERS,
  LETTER_SPACERS,
  NUMBER_MAPS,
  PUNCT_EMOJI_MAP,
  WORD_SPACERS,
} from "./charsets";
import type { ExtensionConfig } from "./config";

export function getEffectiveSpacer(config: ExtensionConfig): string {
  return LETTER_SPACERS[config.letterSpacing] ?? " ";
}

export function getWordSpace(config: ExtensionConfig): string {
  if (config.spaceMode === "custom") {
    return config.customSpace || " ";
  }
  return WORD_SPACERS[config.spaceMode] ?? " ";
}

export function transformChar(ch: string, config: ExtensionConfig): string {
  if (ch === " ") {
    return getWordSpace(config);
  }

  const code = ch.charCodeAt(0);
  const activeMap = CHARSET_MAP[config.charset] ?? CHARSET_MAP.regional!;
  const spacer = getEffectiveSpacer(config);
  const modifier = COMBINING_MODIFIERS[config.combiningModifier] ?? "";

  if (code >= 65 && code <= 90) {
    const mapped = activeMap.upper[code - 65] ?? ch;
    return mapped + modifier + spacer;
  }

  if (code >= 97 && code <= 122) {
    const mapped = activeMap.lower[code - 97] ?? ch;
    return mapped + modifier + spacer;
  }

  if (code >= 48 && code <= 57 && config.numberStyle !== "plain") {
    const numMap = NUMBER_MAPS[config.numberStyle] ?? NUMBER_MAPS.plain;
    const mapped = numMap[code - 48] ?? ch;
    return mapped + spacer;
  }

  if (config.convertPunctuation && PUNCT_EMOJI_MAP[ch]) {
    return PUNCT_EMOJI_MAP[ch] + spacer;
  }

  return ch;
}

export function transformString(input: string, config: ExtensionConfig): string {
  const chars = [...input];
  const ordered =
    config.charset === "upside_down" && config.reverseUpsideDown
      ? chars.reverse()
      : chars;

  let out = "";
  for (const ch of ordered) {
    out += transformChar(ch, config);
  }
  return out;
}

export function countMetrics(text: string): { codepoints: number; utf16: number } {
  const clean = text.replace(/\n$/, "");
  return {
    codepoints: [...clean].length,
    utf16: clean.length,
  };
}
