import type { Metadata } from "next";
import { landingMetadata } from "@/app/metadata";
import { LandingPage } from "@/pages/landing";
import { isLocale, type Locale } from "@/shared/i18n/locales";

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  return isLocale(params.locale) ? landingMetadata(params.locale) : {};
}

export default function LocalizedLanding({ params }: Props) {
  return <LandingPage locale={params.locale as Locale} />;
}
