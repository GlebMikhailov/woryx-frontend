"use client";

import { useEffect, useRef, useState } from "react";
import { frames } from "../model/workflow";
import { MarketplaceScene } from "./MarketplaceScene";
import { SdkPanel } from "./SdkPanel";
import styles from "./demo.module.css";

const totalTime = frames.reduce((sum, frame) => sum + frame.duration, 0);

function locateFrame(time: number) {
  let elapsed = time;
  for (const [step, frame] of frames.entries()) {
    if (elapsed < frame.duration) return { step, elapsed };
    elapsed -= frame.duration;
  }
  return { step: frames.length - 1, elapsed: 0 };
}

export function MarketplaceDemo() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const track = section.current;
    const screen = stage.current;
    if (!track || !screen) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;
    function update() {
      request = 0;
      if (!track || !screen) return;
      const bounds = track.getBoundingClientRect();
      const stageHeight = screen.offsetHeight;
      const top = Math.min(0, window.innerHeight - stageHeight);
      const distance = Math.max(1, bounds.height - stageHeight);
      const progress = Math.max(0, Math.min(1, (top - bounds.top) / distance));
      // Leave the last part of the track for reading the completed export.
      const time = motion.matches
        ? totalTime
        : Math.min(1, progress / 0.94) * totalTime;
      const frame = locateFrame(time);
      screen.style.top = top + "px";
      screen.style.setProperty("--frame-time", frame.elapsed + "ms");
      const duration = frames[frame.step].duration;
      const phase = duration ? Math.min(1, frame.elapsed / duration) : 0;
      const zoom = Math.sin(Math.PI * phase) ** 2;
      screen.style.setProperty(
        "--zoom",
        String(motion.matches ? 1 : 1 + 0.095 * zoom),
      );
      setStep(frame.step);
    }
    function schedule() {
      if (!request) request = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(track);
    observer.observe(screen);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    update();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section
      ref={section}
      className={styles.track}
      aria-label="Woryx marketplace automation walkthrough"
    >
      <div ref={stage} className={styles.stage}>
        <div className={styles.terminal}>
          <div className={styles.bar}>
            <span className={styles.lights} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className={styles.address}>
              market.example{frames[step].path}
            </span>
          </div>
          <div className={styles.browser} data-frame={frames[step].id}>
            <svg
              className={styles.contours}
              viewBox="0 0 1600 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {Array.from({ length: 14 }, (_, i) => (
                <path
                  key={i}
                  d={`M-180 ${95 + i * 19} C240 ${-160 + i * 24} 410 ${700 + i * 13} 840 ${500 + i * 12} S1320 ${-85 + i * 19} 1770 ${80 + i * 24}`}
                />
              ))}
            </svg>
            <MarketplaceScene step={step} />
          </div>
        </div>
        <div className={styles.dock}>
          <h2>{frames[step].label}</h2>
          <SdkPanel step={step} />
        </div>
      </div>
    </section>
  );
}
