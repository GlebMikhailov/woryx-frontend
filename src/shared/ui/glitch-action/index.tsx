import styles from "./action.module.css";

type ActionProps = {
  children: string;
  href?: string;
  icon?: string;
  size?: "sm" | "lg";
};

export function GlitchAction({
  children,
  href,
  icon = "↗",
  size,
}: ActionProps) {
  const className = size ? `${styles.action} ${styles[size]}` : styles.action;
  const content = (
    <>
      <span>{children}</span>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </>
  );
  return href ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <button type="submit" className={className}>
      {content}
    </button>
  );
}
