import { ar } from "./dict/ar";
import { en, type Messages } from "./dict/en";
import { es } from "./dict/es";
import { fr } from "./dict/fr";
import { ru } from "./dict/ru";
import { zh } from "./dict/zh";
import { DEFAULT_LOCALE, type Locale } from "./locales";

const dictionaries: Record<Locale, Messages> = { en, ru, zh, fr, es, ar };

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export type { Messages };
export type CapabilityId = keyof Messages["capabilities"];
export type PlanCopyId = keyof Messages["pricing"]["plans"];
