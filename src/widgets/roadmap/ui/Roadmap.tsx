"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Messages } from "@/shared/i18n/messages";
import { stages } from "../model/roadmap";
import { scenes } from "./Scenes";
import styles from "./roadmap.module.css";

type RoadmapProps = {
  copy: Messages["roadmap"];
  status: Messages["status"];
  capabilities: Messages["capabilities"];
};

export function Roadmap({ copy, status, capabilities }: RoadmapProps) {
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
      aria-label={copy.aria}
    >
      <div className={styles.eyebrow}>{copy.eyebrow}</div>
      <h2>
        {copy.titleTop}
        <br />
        <em>{copy.titleBottom}</em>
      </h2>
      <ol className={styles.list}>
        {stages.map((stage, index) => {
          const StageScene = scenes[stage.id];
          const capability = capabilities[stage.id];
          return (
            <li
              key={stage.id}
              className={styles.item}
              data-status={stage.status}
              data-stage={stage.id}
              style={{ "--i": index } as CSSProperties}
            >
              <span className={styles.status}>{status[stage.status]}</span>
              <span className={styles.body}>
                <span className={styles.title}>{capability.title}</span>
                <span className={styles.text}>{capability.text}</span>
              </span>
              {StageScene ? (
                /* The scene artwork is untranslated English, so it stays LTR. */
                <span className={styles.figure} dir="ltr">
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
