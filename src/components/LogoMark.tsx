import styles from './LogoMark.module.css';

export interface LogoMarkProps {
  /** Rendered width/height in px. */
  size?: number;
  /** Animate the outer arcs in on mount. */
  animate?: boolean;
  /** Accessible name. When omitted the mark is decorative. */
  label?: string;
}

/** The EGM mark recreated in SVG so it scales crisply, themes cleanly and animates. */
export function LogoMark({ size = 40, animate = false, label }: LogoMarkProps) {
  const cls = animate ? styles.animate : '';
  return (
    <svg
      className={`${styles.logo} ${cls}`}
      viewBox="0 0 567 567"
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <g fill="none" strokeWidth="30">
        <path
          className={`${styles.arc} ${styles.a1}`}
          d="M270 15A268.5 268.5 0 0 0 15 270"
          stroke="#00a04a"
          pathLength="1"
        />
        <path
          className={`${styles.dash} ${styles.a2}`}
          d="M15 297A268.5 268.5 0 0 0 270 552"
          stroke="#7fd3a9"
          strokeDasharray="95 22 70 22 45 22 25 22 12"
        />
        <path
          className={`${styles.arc} ${styles.a3}`}
          d="M297 552A268.5 268.5 0 0 0 552 297"
          stroke="#f26522"
          pathLength="1"
        />
        <path
          className={`${styles.dash} ${styles.a4}`}
          d="M297 15A268.5 268.5 0 0 1 552 270"
          stroke="#f9a77c"
          strokeDasharray="12 22 25 22 45 22 70 22 95"
        />
      </g>
      <g fill="none" strokeWidth="26">
        <path className={styles.ring} d="M509.5 270A226 226 0 1 0 509.5 297" stroke="#6d6e71" />
        <path className={styles.ring} d="M445.1 250A165 165 0 1 0 428.6 362" stroke="#8a8b8d" />
      </g>
      <rect className={styles.ring} x="182" y="243" width="262" height="26" fill="#8a8b8d" />
      <rect className={styles.ring} x="182" y="297" width="328" height="26" fill="#6d6e71" />
    </svg>
  );
}
