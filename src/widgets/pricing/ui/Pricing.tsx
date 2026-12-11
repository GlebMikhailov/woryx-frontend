"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Messages } from "@/shared/i18n/messages";
import { plans } from "../model/plans";
import styles from "./pricing.module.css";

type PricingProps = {
  copy: Messages["pricing"];
  status: Messages["status"];
  capabilities: Messages["capabilities"];
};

export function Pricing({ copy, status, capabilities }: PricingProps) {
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
      <p className={styles.lede}>{copy.lede}</p>
      <ul className={styles.grid}>
        {plans.map((plan, index) => (
          <li
            key={plan.id}
            className={styles.plan}
            data-plan={plan.id}
            style={{ "--i": index } as CSSProperties}
          >
            <span className={styles.name}>{plan.name}</span>
            <span className={styles.price}>{plan.price ?? copy.priceTba}</span>
            <span className={styles.tagline}>{copy.plans[plan.id].tagline}</span>
            <ul className={styles.features}>
              {plan.id !== "free" ? (
                <li className={styles.inherits}>
                  {copy.plans[plan.id].inherits}
                </li>
              ) : null}
              {plan.features.map((feature) => (
                <li key={feature.id} className={styles.feature}>
                  <span>{capabilities[feature.id].title}</span>
                  {feature.status ? (
                    <span
                      className={styles.status}
                      data-status={feature.status}
                    >
                      {status[feature.status]}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
