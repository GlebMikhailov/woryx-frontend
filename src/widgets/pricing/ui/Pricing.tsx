"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Messages } from "@/shared/i18n/messages";
import { plans } from "../model/plans";
import styles from "./pricing.module.css";

type PricingProps = {
  copy: Messages["pricing"];
};

export function Pricing({ copy }: PricingProps) {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const reveal = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        reveal.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );
    reveal.observe(node);
    return () => reveal.disconnect();
  }, []);

  return (
    <section
      ref={section}
      className={styles.pricing}
      data-visible={visible}
      aria-label={copy.aria}
    >
      <div className={styles.eyebrow}>{copy.eyebrow}</div>
      <h2>
        {copy.titleTop}
        <br />
        <em>{copy.titleBottom}</em>
      </h2>
      <ul className={styles.grid}>
        {plans.map((plan, index) => (
          <li
            key={plan.id}
            className={styles.plan}
            data-plan={plan.id}
            style={{ "--i": index } as CSSProperties}
          >
            <span className={styles.name}>{plan.name}</span>
            <span className={styles.price}>
              {plan.price ?? copy.priceCustom}
            </span>
            <span className={styles.tagline}>{copy.plans[plan.id].tagline}</span>
            <ul className={styles.features}>
              {copy.plans[plan.id].features.map((feature) => (
                <li key={feature} className={styles.feature}>
                  {feature}
                </li>
              ))}
            </ul>
            {plan.id === "enterprise" && (
              <details className={styles.options}>
                <summary>{copy.plans.enterprise.optionsLabel}</summary>
                <ul>
                  {copy.plans.enterprise.options.map((option) => (
                    <li key={option}>{option}</li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
