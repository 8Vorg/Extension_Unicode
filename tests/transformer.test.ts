import { describe, expect, it } from "vitest";
import { CHARSETS, CHARSET_MAP } from "../lib/charsets";
import { DEFAULT_CONFIG, type ExtensionConfig } from "../lib/config";
import { countMetrics, transformChar, transformString } from "../lib/transformer";

function cfg(patch: Partial<ExtensionConfig>): ExtensionConfig {
  return { ...DEFAULT_CONFIG, ...patch };
}

describe("CHARSETS integrity", () => {
  it("contains 23 distinct charsets, each with 26 upper and 26 lower glyphs", () => {
    expect(CHARSETS.length).toBe(23);
    const ids = new Set<string>();
    for (const cs of CHARSETS) {
      expect(ids.has(cs.id)).toBe(false);
      ids.add(cs.id);
      expect(cs.upper.length).toBe(26);
      expect(cs.lower.length).toBe(26);
      for (const glyph of [...cs.upper, ...cs.lower]) {
        expect(glyph.length).toBeGreaterThan(0);
      }
    }
  });

  it("fixes double_struck lowercase e-i (not Fraktur)", () => {
    const ds = CHARSET_MAP.double_struck!;
    expect(ds.lower.slice(4, 9)).toEqual([
      "\u{1D556}",
      "\u{1D557}",
      "\u{1D558}",
      "\u{1D559}",
      "\u{1D55A}",
    ]);
  });

  it("fixes neg_circled F to U+1F155", () => {
    const nc = CHARSET_MAP.neg_circled!;
    expect(nc.upper[5]).toBe("\u{1F155}");
    expect(nc.lower[5]).toBe("\u{1F155}");
  });
});

describe("transformString & transformChar", () => {
  it("transforms Regional Indicators with anti-flag ZWSP", () => {
    const out = transformString(
      "US",
      cfg({ charset: "regional", letterSpacing: "zwsp" }),
    );
    expect(out).toBe("🇺\u200B🇸\u200B");
  });

  it("applies custom word spacer", () => {
    const out = transformString(
      "a b",
      cfg({ charset: "math_bold_sans", letterSpacing: "none", spaceMode: "custom", customSpace: "⚡" }),
    );
    expect(out).toBe("𝗮⚡𝗯");
  });

  it("transforms numbers according to numberStyle", () => {
    expect(
      transformString("42", cfg({ numberStyle: "math_bold", letterSpacing: "none" })),
    ).toBe("𝟰𝟮");
    expect(
      transformString("42", cfg({ numberStyle: "plain", letterSpacing: "none" })),
    ).toBe("42");
  });

  it("applies combining underline modifier", () => {
    const out = transformChar(
      "A",
      cfg({ charset: "math_bold_sans", letterSpacing: "none", combiningModifier: "underline" }),
    );
    expect(out).toBe("𝗔\u0332");
  });

  it("reverses character order when upside_down and reverseUpsideDown is enabled", () => {
    const out = transformString(
      "ab",
      cfg({ charset: "upside_down", letterSpacing: "none", reverseUpsideDown: true }),
    );
    expect(out).toBe("qɐ");
  });

  it("counts codepoints and UTF-16 length accurately", () => {
    const metrics = countMetrics("🇦🇧\n");
    expect(metrics.codepoints).toBe(2);
    expect(metrics.utf16).toBe(4);
  });
});
