import styles from "./action.module.css";

type ActionProps = { children: string; href?: string; icon?: string };

export function GlitchAction({ children, href, icon = "↗" }: ActionProps) {
  const content = (
    <>
      <span>{children}</span>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </>
  );
  return href ? (
    <a href={href} className={styles.action}>
      {content}
    </a>
  ) : (
    <button type="submit" className={styles.action}>
      {content}
    </button>
  );
}
