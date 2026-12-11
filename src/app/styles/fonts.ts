import { Inter, JetBrains_Mono } from "next/font/google";

/* The latin subset already covers Latin-1 (fr/es accents) and U+0152-0153;
   cyrillic is needed for ru. Inter and JetBrains Mono ship no CJK or Arabic
   glyphs, so zh and ar fall back per glyph via global.css locale chains. */
export const sans = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

export const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
});
