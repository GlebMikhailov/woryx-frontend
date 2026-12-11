import Link from "next/link";
import type { ReactNode } from "react";
import { siteNav } from "@/shared/config/routes";
import { DEFAULT_LOCALE } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { SiteHeader } from "@/widgets/site-header";
import styles from "./inner.module.css";

/* The utility pages are English-only by decision, so no switcher and no locale prop. */
const m = getMessages(DEFAULT_LOCALE);

export function InnerPage({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <SiteHeader locale={DEFAULT_LOCALE} copy={m.header} />
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span>© Woryx</span>
        <nav className={styles.footerNav} aria-label={m.header.navLabel}>
          {siteNav.map((page) => (
            <Link key={page.href} href={page.href}>
              {m.header[page.key]}
            </Link>
          ))}
        </nav>
        <span>{m.footer.tagline}</span>
      </footer>
    </div>
  );
}
