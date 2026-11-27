import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export interface ButtonProps {
  /** Visual style. `primary` uses the orange accent: use at most once per section. */
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'm' | 'l';
  /** Internal (hash router) destination. Renders a router Link. */
  to?: string;
  /** External destination. Renders an anchor that opens in a new tab. */
  href?: string;
  /** Native button type when neither `to` nor `href` is given. */
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}

/** Button / link styled as a CSS-drawn HUD control. */
export function Button({
  variant = 'secondary',
  size = 'm',
  to,
  href,
  type = 'button',
  disabled,
  onClick,
  children,
  className,
}: ButtonProps) {
  const cls = [
    styles.btn,
    styles[variant],
    styles[size === 'l' ? 'sizeL' : 'sizeM'],
    className ?? '',
  ]
    .join(' ')
    .trim();
  const inner = <span className={styles.label}>{children}</span>;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  );
}
