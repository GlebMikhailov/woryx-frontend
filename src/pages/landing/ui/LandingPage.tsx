import { MarketplaceDemo } from "@/widgets/marketplace-demo";
import { Roadmap } from "@/widgets/roadmap";
import { SiteHeader } from "@/widgets/site-header";
import { DemoRequestForm } from "@/features/demo-request";
import { GlitchAction } from "@/shared/ui/glitch-action";
import styles from "./landing.module.css";

const shipped = ["HEADLESS CHROME", "OTP PASSTHROUGH", "SESSION TRACES"];

export function LandingPage() {
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main>
        <section id="top" className={styles.pitch}>
          <div className={styles.eyebrow}>
            {shipped.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <h1>
            Browser automation
            <br />
            <em>that finishes the job.</em>
          </h1>
          <p>
            Runs that used to stall at the sign-in step complete on their own —
            and when one fails, you replay the trace instead of guessing what
            the page did.
          </p>
          <GlitchAction href="#request-demo" icon="↓">
            Request a demo
          </GlitchAction>
        </section>
        <div id="example" className={styles.target}>
          <MarketplaceDemo />
        </div>
        <div id="roadmap" className={styles.target}>
          <Roadmap />
        </div>
        <div id="request-demo" className={styles.target}>
          <section className={styles.request}>
            <div>
              <div className={styles.eyebrow}>REQUEST A DEMO</div>
              <h2>
                Bring your own scenario.
                <br />
                <em>We will run it end to end.</em>
              </h2>
              <p>
                Tell us what you automate and we will walk through it with you —
                sign-in, catalog, export, and the parts that usually break.
              </p>
            </div>
            <DemoRequestForm />
          </section>
        </div>
      </main>
      <footer className={styles.footer}>
        <span>© woryx</span>
        <span>Headless Chrome, driven from code</span>
      </footer>
    </div>
  );
}
