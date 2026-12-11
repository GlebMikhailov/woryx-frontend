"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { authPath, siteNav } from "@/shared/config/routes";
import { isLocale, type Locale } from "@/shared/i18n/locales";
import type { Messages } from "@/shared/i18n/messages";
import { GlitchAction } from "@/shared/ui/glitch-action";
import { LocaleSwitcher } from "./LocaleSwitcher";
import styles from "./header.module.css";

type SiteHeaderProps = {
  locale: Locale;
  copy: Messages["header"];
  /* Only the landing exists in six languages, so only it gets the switcher. */
  localized?: boolean;
};

export function SiteHeader({
  locale,
  copy,
  localized = false,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "/";
  const segment = pathname.split("/")[1] ?? "";
  /* On any landing the brand scrolls up; on the utility pages it goes home. */
  const brandHref = pathname === "/" || isLocale(segment) ? "#top" : "/";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={styles.bar}>
        <a className={styles.brand} href={brandHref}>
          <img src="/icons/woryx-iris.svg" alt="" width="22" height="22" />
          <span className={styles.wordmark}>Woryx</span>
        </a>
        <nav className={styles.nav} aria-label={copy.navLabel}>
          {siteNav.map((page) => (
            <Link
              key={page.href}
              className={styles.link}
              href={page.href}
              aria-current={pathname === page.href ? "page" : undefined}
            >
              {copy[page.key]}
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          {localized ? (
            <LocaleSwitcher locale={locale} label={copy.language} />
          ) : null}
          <GlitchAction href={authPath} size="sm">
            {copy.login}
          </GlitchAction>
        </div>
      </div>
    </header>
  );
}
