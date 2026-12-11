"use client";

import { useState } from "react";
import { GlitchAction } from "@/shared/ui/glitch-action";
import styles from "./form.module.css";

export function DemoRequestForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className={styles.done} role="status">
        <strong>Thanks — we will be in touch about your demo.</strong>
        <span>
          Meanwhile the Example above walks the same flow end to end: sign-in
          with a one-time code, catalog search, CSV export.
        </span>
      </div>
    );
  }

  return (
    // Nothing is submitted yet: this panel promises contact the form cannot keep
    // until it is wired to a backend.
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Work email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Company</span>
          <input
            type="text"
            name="company"
            autoComplete="organization"
            required
            placeholder="Where you work"
          />
        </label>
      </div>
      <label className={styles.field}>
        <span className={styles.label}>What do you want to automate?</span>
        <textarea
          name="task"
          rows={3}
          placeholder="Sign-in flows, catalog exports, price monitoring…"
        />
      </label>
      <label className={styles.consent}>
        <input type="checkbox" name="consent" required />
        <span>I agree to woryx contacting me about this request.</span>
      </label>
      <GlitchAction>Request a demo</GlitchAction>
    </form>
  );
}
