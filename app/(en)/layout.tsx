import type { Metadata } from "next";
import type { ReactNode } from "react";
import { baseMetadata } from "@/app/metadata";
import { RootShell } from "@/app/ui/RootShell";

export const metadata: Metadata = baseMetadata;

export default function DefaultLocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RootShell lang="en" dir="ltr">
      {children}
    </RootShell>
  );
}
