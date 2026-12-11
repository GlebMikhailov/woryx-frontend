import type { ReactNode } from "react";
import "@/app/styles/global.css";
import { mono, sans } from "@/app/styles/fonts";

/* Two root layouts (the English group and [locale]) share this shell. */
export function RootShell({
  lang,
  dir,
  children,
}: {
  lang: string;
  dir: "ltr" | "rtl";
  children: ReactNode;
}) {
  return (
    <html lang={lang} dir={dir} className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
