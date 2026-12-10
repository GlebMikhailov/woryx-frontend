import { authPath } from "@/shared/config/routes";
import { GlitchAction } from "@/shared/ui/glitch-action";
import styles from "./form.module.css";

export function EarlyAccessForm() {
  return (
    <form className={styles.form} action={authPath}>
      <label className={styles.field}>
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
        <input
          type="email"
          autoComplete="email"
          required
          aria-label="Email address"
          placeholder="Enter your email address"
        />
      </label>
      <GlitchAction>Get Early Access</GlitchAction>
    </form>
  );
}
