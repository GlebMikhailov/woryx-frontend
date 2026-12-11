import type { Metadata } from "next";
import { landingAlternates, type Locale } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";

export const baseMetadata: Metadata = {
  icons: {
    icon: [{ url: "/icons/woryx-iris.svg", type: "image/svg+xml" }],
  },
};

/* The landing is the only localized route, so only it declares alternates. */
export function landingMetadata(locale: Locale): Metadata {
  const messages = getMessages(locale);
  return {
    ...baseMetadata,
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: { languages: landingAlternates() },
  };
}
