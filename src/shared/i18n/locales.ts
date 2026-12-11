/** The six official UN languages. The set is fixed by the project rule: never add or drop one. */
export const LOCALES = ["en", "ru", "zh", "fr", "es", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

/** English is the base locale and lives at `/`, so it carries no prefix. */
export const DEFAULT_LOCALE: Locale = "en";

export const localeMeta: Record<
  Locale,
  { label: string; dir: "ltr" | "rtl" }
> = {
  en: { label: "English", dir: "ltr" },
  ru: { label: "Русский", dir: "ltr" },
  zh: { label: "简体中文", dir: "ltr" },
  fr: { label: "Français", dir: "ltr" },
  es: { label: "Español", dir: "ltr" },
  ar: { label: "العربية", dir: "rtl" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return localeMeta[locale].dir;
}

/** `/` for English, `/{locale}` for the rest; a sub-path is appended to either. */
export function localePath(locale: Locale, path = "/"): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** hreflang alternates for the landing, including the x-default pointing at English. */
export function landingAlternates(): Record<string, string> {
  const languages: Record<string, string> = { "x-default": "/" };
  for (const locale of LOCALES) languages[locale] = localePath(locale);
  return languages;
}
