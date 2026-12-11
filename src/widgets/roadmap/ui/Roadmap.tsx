"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { stages, statusLabels } from "../model/roadmap";
import { scenes } from "./Scenes";
import styles from "./roadmap.module.css";

export function Roadmap() {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [live, setLive] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const track = section.current;
    if (!track) return;
    const reveal = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        reveal.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );
    reveal.observe(track);

    // A row only animates its scene while it is on screen.
    const play = new IntersectionObserver(
      (entries) => {
        setLive((prev) => {
          const next = { ...prev };
          for (const entry of entries) {
            const id = entry.target.getAttribute("data-stage");
            if (id) next[id] = entry.isIntersecting;
          }
          return next;
        });
      },
      { rootMargin: "120px" },
    );
    track.querySelectorAll("[data-stage]").forEach((item) => play.observe(item));

    return () => {
      reveal.disconnect();
      play.disconnect();
    };
  }, []);

  return (
    <section
      ref={section}
      className={styles.roadmap}
      data-visible={visible}
      aria-label="Woryx roadmap"
    >
      <div className={styles.eyebrow}>ROADMAP</div>
      <h2>
        What the SDK does today,
        <br />
        <em>and what it is becoming.</em>
      </h2>
      <ol className={styles.list}>
        {stages.map((stage, index) => {
          const StageScene = scenes[stage.id];
          return (
            <li
              key={stage.id}
              className={styles.item}
              data-status={stage.status}
              data-stage={stage.id}
              style={{ "--i": index } as CSSProperties}
            >
              <span className={styles.status}>{statusLabels[stage.status]}</span>
              <span className={styles.body}>
                <span className={styles.title}>{stage.title}</span>
                <span className={styles.text}>{stage.text}</span>
              </span>
              {StageScene ? (
                <span className={styles.figure}>
                  <StageScene live={Boolean(live[stage.id])} />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
