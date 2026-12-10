import { frames } from "../model/workflow";
import styles from "./demo.module.css";

function CodeLine({ source }: { source: string }) {
  return source
    .split(/("[^"]*"|\b(?:await|new|const)\b|\b\w+(?=\())/g)
    .map((token, index) => {
      const color = token.startsWith('"')
        ? styles.literal
        : /^(await|new|const)$/.test(token)
          ? styles.keyword
          : /^\w+$/.test(token)
            ? styles.method
            : undefined;
      return (
        <span key={index} className={color}>
          {token}
        </span>
      );
    });
}

export function SdkPanel({ step }: { step: number }) {
  const frame = frames[step];
  const firstLine = frames
    .slice(0, step)
    .reduce((count, item) => count + item.code.length, 1);
  return (
    <section
      className={styles.editor}
      aria-label="Woryx SDK code for the current browser step"
    >
      <div className={styles.editorBar}>
        <span>
          <b>TS</b> marketplace.ts
        </span>
        <span>Woryx SDK</span>
      </div>
      <pre key={frame.id} className={styles.code}>
        <code>
          {frame.code.map((line, i) => (
            <span className={styles.codeLine} key={line}>
              <span className={styles.lineNumber} aria-hidden="true">
                {firstLine + i}
              </span>
              <span>
                <CodeLine source={line} />
              </span>
            </span>
          ))}
        </code>
      </pre>
    </section>
  );
}
