import { InnerPage } from "@/pages/inner";
import { DEFAULT_LOCALE } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { GlitchAction } from "@/shared/ui/glitch-action";
import ArrowDownMd from "@/shared/ui/icons/Arrow/Arrow_Down_MD.svg";
import { Pricing } from "@/widgets/pricing";
import styles from "./pricing.module.css";

/* English-only route: it renders the same widget with the base dictionary. */
const m = getMessages(DEFAULT_LOCALE);

export function PricingPage() {
  return (
    <InnerPage>
      <Pricing
        copy={m.pricing}
        status={m.status}
        capabilities={m.capabilities}
      />
      <div className={styles.cta}>
        <p>Want to see it on your own scenario?</p>
        <GlitchAction href="/#request-demo" icon={ArrowDownMd}>
          Request a demo
        </GlitchAction>
      </div>
    </InnerPage>
  );
}
