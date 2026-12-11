import type { ReactNode } from "react";
import styles from "./code-block.module.css";

const TOKEN =
  /(\/\/.*|#.*)|("[^"]*"|'[^']*')|\b(await|const|let|new|from|import|return|async)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()/g;

/** Splits one source line into coloured spans. Empty pieces are skipped. */
export function highlight(source: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((match = TOKEN.exec(source))) {
    if (match.index > cursor) nodes.push(source.slice(cursor, match.index));
    const [token, comment, literal, keyword, method] = match;
    const className = comment
      ? styles.comment
      : literal
        ? styles.literal
        : keyword
          ? styles.keyword
          : method
            ? styles.method
            : undefined;
    nodes.push(
      <span key={match.index} className={className}>
        {token}
      </span>,
    );
    cursor = match.index + token.length;
  }
  if (cursor < source.length) nodes.push(source.slice(cursor));
  return nodes;
}

export function CodeBlock({
  lang,
  lines,
  caption,
}: {
  lang: string;
  lines: string[];
  caption?: string;
}) {
  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <span className={styles.lang}>{lang}</span>
        {caption ? <span className={styles.caption}>{caption}</span> : null}
      </div>
      <pre className={styles.pre} dir="ltr">
        <code>
          {lines.map((line, index) => (
            <span className={styles.line} key={index}>
              {line ? highlight(line) : " "}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
