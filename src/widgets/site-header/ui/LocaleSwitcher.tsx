"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LOCALES, localeMeta, localePath, type Locale } from "@/shared/i18n/locales";
import styles from "./switcher.module.css";

type LocaleSwitcherProps = { locale: Locale; label: string };

export function LocaleSwitcher({ locale, label }: LocaleSwitcherProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={styles.switcher} ref={root}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={label}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.code}>{locale}</span>
        <svg className={styles.chevron} viewBox="0 0 8 5" aria-hidden="true">
          <path d="M0 0h8L4 5z" fill="currentColor" />
        </svg>
      </button>
      {open ? (
        <ul className={styles.menu}>
          {LOCALES.map((code) => (
            <li key={code}>
              <Link
                className={styles.item}
                href={localePath(code)}
                lang={code}
                dir={localeMeta[code].dir}
                aria-current={code === locale ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {localeMeta[code].label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
