export type CharsetCategory = "emoji" | "mathematical" | "international";

export interface CharsetDefinition {
  id: string;
  label: string;
  category: CharsetCategory;
  sample: string;
  upper: string[];
  lower: string[];
  supportsReverse?: boolean;
}

function range(startCodePoint: number, count = 26): string[] {
  return Array.from({ length: count }, (_, i) => String.fromCodePoint(startCodePoint + i));
}

function chars(str: string): string[] {
  return [...str];
}

export const CHARSETS: readonly CharsetDefinition[] = [
  // --- Emoji & Block Indicators ---
  {
    id: "regional",
    label: "Regional Indicators (🇦 🇧 🇨)",
    category: "emoji",
    sample: "🇦 🇧 🇨",
    upper: range(0x1f1e6),
    lower: range(0x1f1e6),
  },
  {
    id: "neg_squared",
    label: "Negative Squared Block (🅰 🅱 🅲)",
    category: "emoji",
    sample: "🅰🅱🅲",
    upper: range(0x1f170),
    lower: range(0x1f170),
  },
  {
    id: "squared",
    label: "Squared Outline (🄰 🄱 🄲)",
    category: "emoji",
    sample: "🄰🄱🄲",
    upper: range(0x1f130),
    lower: range(0x1f130),
  },
  {
    id: "neg_circled",
    label: "Negative Circled (🅐 🅑 🅒)",
    category: "emoji",
    sample: "🅐🅑🅒",
    upper: range(0x1f150),
    lower: range(0x1f150),
  },
  {
    id: "circled",
    label: "Circled Bubble (Ⓐ Ⓑ Ⓒ / ⓐ ⓑ ⓒ)",
    category: "emoji",
    sample: "Ⓐⓑⓒ",
    upper: range(0x24b6),
    lower: range(0x24d0),
  },
  {
    id: "parenthesized",
    label: "Parenthesized (🄐 🄑 🄒 / ⒜ ⒝ ⒞)",
    category: "emoji",
    sample: "🄐⒝⒞",
    upper: range(0x1f110),
    lower: range(0x249c),
  },

  // --- Mathematical & Typographic ---
  {
    id: "math_bold_sans",
    label: "Bold Sans (𝗔 𝗕 𝗖)",
    category: "mathematical",
    sample: "𝗔𝗯𝗰",
    upper: range(0x1d5d4),
    lower: range(0x1d5ee),
  },
  {
    id: "math_italic_sans",
    label: "Italic Sans (𝘈 𝘉 𝘊)",
    category: "mathematical",
    sample: "𝘈𝘣𝘤",
    upper: range(0x1d608),
    lower: range(0x1d622),
  },
  {
    id: "math_bold_italic_sans",
    label: "Bold Italic Sans (𝘼 𝘽 𝘾)",
    category: "mathematical",
    sample: "𝘼𝙗𝙘",
    upper: range(0x1d63c),
    lower: range(0x1d656),
  },
  {
    id: "math_serif_bold",
    label: "Serif Bold (𝐀 𝐁 𝐂)",
    category: "mathematical",
    sample: "𝐀𝐛𝐜",
    upper: range(0x1d400),
    lower: range(0x1d41a),
  },
  {
    id: "script",
    label: "Script / Cursive (𝒜 ℬ 𝒞)",
    category: "mathematical",
    sample: "𝒜𝒷𝒸",
    upper: [
      "\u{1D49C}", "\u212C", "\u{1D49E}", "\u{1D49F}", "\u2130", "\u2131",
      "\u{1D4A2}", "\u210B", "\u2110", "\u{1D4A5}", "\u{1D4A6}", "\u2112",
      "\u2133", "\u{1D4A9}", "\u{1D4AA}", "\u{1D4AB}", "\u{1D4AC}", "\u211B",
      "\u{1D4AE}", "\u{1D4AF}", "\u{1D4B0}", "\u{1D4B1}", "\u{1D4B2}", "\u{1D4B3}",
      "\u{1D4B4}", "\u{1D4B5}",
    ],
    lower: [
      "\u{1D4B6}", "\u{1D4B7}", "\u{1D4B8}", "\u{1D4B9}", "\u212F", "\u{1D4BB}",
      "\u210A", "\u{1D4BD}", "\u{1D4BE}", "\u{1D4BF}", "\u{1D4C0}", "\u{1D4C1}",
      "\u{1D4C2}", "\u{1D4C3}", "\u2134", "\u{1D4C5}", "\u{1D4C6}", "\u{1D4C7}",
      "\u{1D4C8}", "\u{1D4C9}", "\u{1D4CA}", "\u{1D4CB}", "\u{1D4CC}", "\u{1D4CD}",
      "\u{1D4CE}", "\u{1D4CF}",
    ],
  },
  {
    id: "bold_script",
    label: "Bold Script (𝓐 𝓑 𝓒)",
    category: "mathematical",
    sample: "𝓐𝓫𝓬",
    upper: range(0x1d4d0),
    lower: range(0x1d4ea),
  },
  {
    id: "fraktur",
    label: "Gothic / Fraktur (𝔄 𝔅 ℭ)",
    category: "mathematical",
    sample: "𝔄𝔟𝔠",
    upper: [
      "\u{1D504}", "\u{1D505}", "\u212D", "\u{1D507}", "\u{1D508}", "\u{1D509}",
      "\u{1D50A}", "\u210C", "\u2111", "\u{1D50D}", "\u{1D50E}", "\u{1D50F}",
      "\u{1D510}", "\u{1D511}", "\u{1D512}", "\u{1D513}", "\u{1D514}", "\u211C",
      "\u{1D516}", "\u{1D517}", "\u{1D518}", "\u{1D519}", "\u{1D51A}", "\u{1D51B}",
      "\u{1D51C}", "\u2128",
    ],
    lower: range(0x1d51e),
  },
  {
    id: "bold_fraktur",
    label: "Bold Gothic / Fraktur (𝕬 𝕭 𝕮)",
    category: "mathematical",
    sample: "𝕬𝖇𝖈",
    upper: range(0x1d56c),
    lower: range(0x1d586),
  },
  {
    id: "double_struck",
    label: "Double-Struck (𝔸 𝔹 ℂ)",
    category: "mathematical",
    sample: "𝔸𝕓𝕔",
    upper: [
      "\u{1D538}", "\u{1D539}", "\u2102", "\u{1D53B}", "\u{1D53C}", "\u{1D53D}",
      "\u{1D53E}", "\u210D", "\u{1D540}", "\u{1D541}", "\u{1D542}", "\u{1D543}",
      "\u{1D544}", "\u2115", "\u{1D546}", "\u2119", "\u211A", "\u211D",
      "\u{1D54A}", "\u{1D54B}", "\u{1D54C}", "\u{1D54D}", "\u{1D54E}", "\u{1D54F}",
      "\u{1D550}", "\u2124",
    ],
    lower: range(0x1d552),
  },
  {
    id: "monospace",
    label: "Monospace Typewriter (𝙰 𝙱 𝙲)",
    category: "mathematical",
    sample: "𝙰𝚋𝚌",
    upper: range(0x1d670),
    lower: range(0x1d68a),
  },

  // --- International & Stylized ---
  {
    id: "fullwidth",
    label: "Fullwidth Vaporwave (Ａ Ｂ Ｃ)",
    category: "international",
    sample: "Ａｂｃ",
    upper: range(0xff21),
    lower: range(0xff41),
  },
  {
    id: "small_caps",
    label: "Small Caps (ᴀ ʙ ᴄ)",
    category: "international",
    sample: "ᴀʙᴄ",
    upper: chars("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"),
    lower: chars("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"),
  },
  {
    id: "faux_cyrillic",
    label: "Faux Cyrillic (Д Б С)",
    category: "international",
    sample: "Дбс",
    upper: chars("ДБСDЗҒGНІЈКLМЙФРQЯЅТЦVШХЧZ"),
    lower: chars("абсdзfghіјкlмпорqгѕтцvшхчz"),
  },
  {
    id: "faux_greek",
    label: "Faux Greek (Α Β Γ)",
    category: "international",
    sample: "Αβγ",
    upper: chars("ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩΥΖ"),
    lower: chars("αβγδεζηθικλμνξοπρστυφχψωυζ"),
  },
  {
    id: "elder_futhark",
    label: "Elder Futhark Runic (ᚨ ᛒ ᚲ)",
    category: "international",
    sample: "ᚨᛒᚲ",
    upper: chars("ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᛩᚱᛋᛏᚢᚡᚹᛪᛇᛉ"),
    lower: chars("ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᛩᚱᛋᛏᚢᚡᚹᛪᛇᛉ"),
  },
  {
    id: "upside_down",
    label: "Upside-Down Flipped (ɐ q ɔ)",
    category: "international",
    sample: "ɐqɔ",
    upper: chars("∀qƆpƎℲפHIſʞ˥WNOԀQᴚS⊥∩ΛMX⅄Z"),
    lower: chars("ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz"),
    supportsReverse: true,
  },
  {
    id: "superscript",
    label: "Superscript Tiny (ᵃ ᵇ ᶜ)",
    category: "international",
    sample: "ᵃᵇᶜ",
    upper: chars("ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ"),
    lower: chars("ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ"),
  },
] as const;

export const CHARSET_MAP: Record<string, CharsetDefinition> = Object.fromEntries(
  CHARSETS.map((c) => [c.id, c]),
);

export type NumberStyle =
  | "keycap"
  | "math_bold"
  | "double_struck"
  | "fullwidth"
  | "circled"
  | "plain";

export const NUMBER_MAPS: Record<NumberStyle, readonly string[]> = {
  keycap: ["0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣"],
  math_bold: range(0x1d7ec, 10),
  double_struck: range(0x1d7d8, 10),
  fullwidth: range(0xff10, 10),
  circled: ["⓪", "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨"],
  plain: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
};

export const PUNCT_EMOJI_MAP: Record<string, string> = {
  "!": "❗",
  "?": "❓",
};

export type CombiningModifier = "none" | "underline" | "double_underline" | "strikethrough" | "slash";

export const COMBINING_MODIFIERS: Record<CombiningModifier, string> = {
  none: "",
  underline: "\u0332",
  double_underline: "\u0333",
  strikethrough: "\u0336",
  slash: "\u0338",
};

export type LetterSpacingMode = "standard" | "zwsp" | "hair" | "dot" | "none";

export const LETTER_SPACERS: Record<LetterSpacingMode, string> = {
  standard: " ",
  zwsp: "\u200B",
  hair: "\u200A",
  dot: "·",
  none: "",
};

export type WordSpaceMode =
  | "double"
  | "single"
  | "em"
  | "black_box"
  | "blue_box"
  | "white_pip"
  | "clap"
  | "custom";

export const WORD_SPACERS: Record<Exclude<WordSpaceMode, "custom">, string> = {
  double: "  ",
  single: " ",
  em: "\u2003",
  black_box: "⬛",
  blue_box: "🟦",
  white_pip: "▫️",
  clap: "👏",
};
