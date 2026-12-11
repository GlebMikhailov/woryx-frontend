import { MarketplaceDemo } from "@/widgets/marketplace-demo";
import { Roadmap } from "@/widgets/roadmap";
import { EarlyAccessForm } from "@/features/early-access";
import { authPath } from "@/shared/config/routes";
import { GlitchAction } from "@/shared/ui/glitch-action";
import styles from "./landing.module.css";

export function LandingPage() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <svg width="35" height="27" viewBox="0 0 35 27" aria-hidden="true">
            <path
              fill="currentColor"
              d="M1 4h7l1 12 6-12h6l1 12 6-12h7L24 25h-7l-1-11-6 11H3z"
            />
          </svg>
          woryx
        </div>
        <GlitchAction href={authPath}>Log in</GlitchAction>
      </header>
      <main>
        <section className={styles.pitch}>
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
          <EarlyAccessForm />
        </section>
        <MarketplaceDemo />
        <Roadmap />
      </main>
      <footer className={styles.footer}>
        <span>© woryx</span>
        <span>Browser automation SDK</span>
      </footer>
    </div>
  );
}
