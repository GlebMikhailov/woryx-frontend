import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/styles/global.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "woryx — Browser automation that finishes the job",
  description:
    "A headless Chrome driven from code: one-time codes land inside the running scenario, fingerprint profiles survive a move to another host, and every session leaves a trace you can replay.",
  icons: {
    icon: [{ url: "/icons/woryx-iris.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
