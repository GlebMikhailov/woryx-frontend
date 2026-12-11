import type { ComponentType, SVGProps } from "react";
import ArrowUpRightMd from "@/shared/ui/icons/Arrow/Arrow_Up_Right_MD.svg";
import styles from "./action.module.css";

type ActionIcon = ComponentType<SVGProps<SVGSVGElement>>;

type ActionProps = {
  children: string;
  href?: string;
  icon?: ActionIcon;
  size?: "sm" | "lg";
};

export function GlitchAction({
  children,
  href,
  icon: Icon = ArrowUpRightMd,
  size,
}: ActionProps) {
  const className = size ? `${styles.action} ${styles[size]}` : styles.action;
  const content = (
    <>
      <span>{children}</span>
      <span className={styles.icon} aria-hidden="true">
        <Icon />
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
