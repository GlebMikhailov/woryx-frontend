"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Messages } from "@/shared/i18n/messages";
import { CodeBlock } from "@/shared/ui/code-block";
import { stages } from "../model/roadmap";
import type { Stage } from "../model/roadmap";
import { scenes } from "./Scenes";
import styles from "./roadmap.module.css";

type RoadmapProps = {
  copy: Messages["roadmap"];
  status: Messages["status"];
  capabilities: Messages["capabilities"];
};

type TabId = "text" | "code";

function StageCard({
  stage,
  capability,
  statusLabel,
  copy,
  live,
}: {
  stage: Stage;
  capability: Messages["capabilities"][keyof Messages["capabilities"]];
  statusLabel: string;
  copy: RoadmapProps["copy"];
  live: boolean;
}) {
  const [tab, setTab] = useState<TabId>("text");
  const Scene = scenes[stage.id];
  const tabs: { id: TabId; label: string }[] = [
    { id: "text", label: copy.tabDescription },
    { id: "code", label: copy.tabCode },
  ];

  return (
    <article className={styles.card}>
      <header className={styles.head}>
        <span className={styles.status}>{statusLabel}</span>
        <h3 className={styles.title}>{capability.title}</h3>
      </header>

      <div className={styles.tabs} role="tablist" aria-label={capability.title}>
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${stage.id}-${item.id}-tab`}
            aria-controls={`${stage.id}-${item.id}-panel`}
            aria-selected={tab === item.id}
            data-active={tab === item.id}
            className={styles.tab}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Both panels stay mounted and stacked so the card does not jump when
          the tab changes. */}
      <div className={styles.panels}>
        <div
          className={styles.panel}
          role="tabpanel"
          id={`${stage.id}-text-panel`}
          aria-labelledby={`${stage.id}-text-tab`}
          data-active={tab === "text"}
        >
          <p className={styles.text}>{capability.text}</p>
        </div>
        <div
          className={styles.panel}
          role="tabpanel"
          id={`${stage.id}-code-panel`}
          aria-labelledby={`${stage.id}-code-tab`}
          data-active={tab === "code"}
        >
          {stage.sketch ? (
            <p className={styles.sketch}>{copy.sketch}</p>
          ) : null}
          {stage.code.map((block) => (
            <CodeBlock key={block.lang} lang={block.lang} lines={block.lines} />
          ))}
        </div>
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
            data-side={index % 2 === 0 ? "left" : "right"}
            style={
              {
                "--r": Math.floor(index / 2) + 1,
                "--c": index % 2 === 0 ? 1 : 3,
                "--i": index,
              } as CSSProperties
            }
          >
            <span className={styles.node} aria-hidden="true" />
            <StageCard
              stage={stage}
              capability={capabilities[stage.id]}
              statusLabel={status[stage.status]}
              copy={copy}
              live={Boolean(live[stage.id])}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
