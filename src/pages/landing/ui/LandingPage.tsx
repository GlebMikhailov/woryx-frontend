import { MarketplaceDemo } from "@/widgets/marketplace-demo";
import { Roadmap } from "@/widgets/roadmap";
import { SiteHeader } from "@/widgets/site-header";
import { EarlyAccessForm } from "@/features/early-access";
import styles from "./landing.module.css";

export function LandingPage() {
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main>
        <section id="top" className={styles.pitch}>
          <div className={styles.eyebrow}>DEVELOPER PREVIEW</div>
          <h1>
            Browser automation.
            <br />
            <em>Engineered for scale.</em>
          </h1>
          <p>
            A developer-first SDK for building and scaling browser automation
            workflows.
          </p>
          <div id="early-access" className={styles.target}>
            <EarlyAccessForm />
          </div>
        </section>
        <div id="example" className={styles.target}>
          <MarketplaceDemo />
        </div>
        <div id="roadmap" className={styles.target}>
          <Roadmap />
        </div>
      </main>
      <footer className={styles.footer}>
        <span>© woryx</span>
        <span>Browser automation SDK</span>
      </footer>
    </div>
  );
}
