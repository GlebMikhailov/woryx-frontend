"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Messages } from "@/shared/i18n/messages";
import { stages } from "../model/roadmap";
import type { Stage } from "../model/roadmap";
import { scenes } from "./Scenes";
import styles from "./roadmap.module.css";

type RoadmapProps = {
  copy: Messages["roadmap"];
  status: Messages["status"];
  capabilities: Messages["capabilities"];
};

function StageCard({
  stage,
  capability,
  statusLabel,
  live,
}: {
  stage: Stage;
  capability: Messages["capabilities"][keyof Messages["capabilities"]];
  statusLabel: string;
  live: boolean;
}) {
  const Scene = scenes[stage.id];

  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <header className={styles.head}>
          <span className={styles.status}>{statusLabel}</span>
          <h3 className={styles.title}>{capability.title}</h3>
        </header>

        <p className={styles.text}>{capability.text}</p>
      </div>

      {Scene ? (
        /* The scene artwork is untranslated English, so it stays LTR. */
        <span className={styles.figure} dir="ltr">
          <Scene live={live} />
        </span>
      ) : null}
    </article>
  );
}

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
        {stages.map((stage, index) => (
          <li
            key={stage.id}
            className={styles.item}
            data-status={stage.status}
            data-stage={stage.id}
            style={{ "--i": index } as CSSProperties}
          >
            <StageCard
              stage={stage}
              capability={capabilities[stage.id]}
              statusLabel={status[stage.status]}
              live={Boolean(live[stage.id])}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
