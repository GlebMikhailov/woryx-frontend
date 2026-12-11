import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { baseMetadata } from "@/app/metadata";
import { RootShell } from "@/app/ui/RootShell";
import {
  DEFAULT_LOCALE,
  LOCALES,
  dirOf,
  isLocale,
} from "@/shared/i18n/locales";

export const metadata: Metadata = baseMetadata;

export function generateStaticParams() {
  return LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).map((locale) => ({
    locale,
  }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  /* English lives at "/" — /en and any unknown code must not render. */
  if (!isLocale(params.locale) || params.locale === DEFAULT_LOCALE) notFound();
  return (
    <RootShell lang={params.locale} dir={dirOf(params.locale)}>
      {children}
    </RootShell>
  );
}
