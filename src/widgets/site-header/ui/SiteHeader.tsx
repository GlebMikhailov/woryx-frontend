"use client";

import { useEffect, useState } from "react";
import { authPath } from "@/shared/config/routes";
import { GlitchAction } from "@/shared/ui/glitch-action";
import styles from "./header.module.css";

const sections = [
  { id: "example", label: "Example" },
  { id: "roadmap", label: "Roadmap" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#top">
          <img src="/icons/woryx-iris.svg" alt="" width="30" height="30" />
          woryx
        </a>
        <nav className={styles.nav} aria-label="Page sections">
          {sections.map((section) => (
            <a
              key={section.id}
              className={styles.link}
              href={`#${section.id}`}
            >
              {section.label}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <a className={styles.cta} href="#early-access">
            Get early access
          </a>
          <span className={styles.login}>
            <GlitchAction href={authPath}>Log in</GlitchAction>
          </span>
        </div>
      </div>
    </header>
  );
}
