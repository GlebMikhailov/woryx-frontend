import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/styles/global.css";

export const metadata: Metadata = {
  title: "woryx — Browser automation",
  description:
    "A developer-first SDK for building and scaling browser automation workflows.",
  icons: {
    icon: [{ url: "/icons/woryx-iris.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
