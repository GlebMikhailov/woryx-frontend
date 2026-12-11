import Link from "next/link";
import { DemoRequestForm } from "@/features/demo-request";
import { siteNav } from "@/shared/config/routes";
import { DEFAULT_LOCALE, type Locale } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { GlitchAction } from "@/shared/ui/glitch-action";
import ArrowDownMd from "@/shared/ui/icons/Arrow/Arrow_Down_MD.svg";
import { MarketplaceDemo } from "@/widgets/marketplace-demo";
import { Pricing } from "@/widgets/pricing";
import { Roadmap } from "@/widgets/roadmap";
import { SiteHeader } from "@/widgets/site-header";
import styles from "./landing.module.css";

export function LandingPage({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const m = getMessages(locale);

  return (
    <div className={styles.shell}>
      <SiteHeader locale={locale} copy={m.header} localized />
      <main>
        <section id="top" className={styles.pitch}>
          <div className={styles.eyebrow}>
            {m.hero.ticker.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <h1>
            {m.hero.titleTop}
            <br />
            <em>{m.hero.titleBottom}</em>
          </h1>
          <p>{m.hero.sub}</p>
          <GlitchAction href="#request-demo" icon={ArrowDownMd}>
            {m.hero.cta}
          </GlitchAction>
        </section>
        {/* The demo scene is untranslated English artwork: keep it LTR in every locale. */}
        <div id="example" className={styles.target} dir="ltr">
          <MarketplaceDemo />
        </div>
        <div id="roadmap" className={styles.target}>
          <Roadmap
            copy={m.roadmap}
            status={m.status}
            capabilities={m.capabilities}
          />
        </div>
        <div id="pricing" className={styles.target}>
          <Pricing
            copy={m.pricing}
            status={m.status}
            capabilities={m.capabilities}
          />
        </div>
        <div id="request-demo" className={styles.target}>
          <section className={styles.request}>
            <div>
              <div className={styles.eyebrow}>{m.request.eyebrow}</div>
              <h2>
                {m.request.titleTop}
                <br />
                <em>{m.request.titleBottom}</em>
              </h2>
              <p>{m.request.lede}</p>
            </div>
            <DemoRequestForm copy={m.form} />
          </section>
        </div>
      </main>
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
