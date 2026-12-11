"use client";

import { useState } from "react";
import type { Messages } from "@/shared/i18n/messages";
import { GlitchAction } from "@/shared/ui/glitch-action";
import styles from "./form.module.css";

export function DemoRequestForm({ copy }: { copy: Messages["form"] }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className={styles.done} role="status">
        <strong>{copy.doneTitle}</strong>
        <span>{copy.doneText}</span>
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
          <span className={styles.label}>{copy.email}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder={copy.emailPlaceholder}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{copy.company}</span>
          <input
            type="text"
            name="company"
            autoComplete="organization"
            required
            placeholder={copy.companyPlaceholder}
          />
        </label>
      </div>
      <label className={styles.field}>
        <span className={styles.label}>{copy.task}</span>
        <textarea name="task" rows={5} placeholder={copy.taskPlaceholder} />
      </label>
      <label className={styles.consent}>
        <input type="checkbox" name="consent" required />
        <span>{copy.consent}</span>
      </label>
      <GlitchAction size="lg">{copy.submit}</GlitchAction>
    </form>
  );
}
