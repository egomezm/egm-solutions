import { Counter } from './Counter';
import { Sparkline } from './Sparkline';
import styles from './StatCounter.module.css';

export interface StatCounterProps {
  value: number;
  suffix?: string;
  /** Mono label shown under the number. */
  label: string;
  /** Optional decorative trend series. */
  trend?: number[];
  /** Makes this the section's orange emphasis metric. */
  highlight?: boolean;
}

/** Animated key metric with label and optional sparkline. */
export function StatCounter({ value, suffix, label, trend, highlight }: StatCounterProps) {
  return (
    <div className={styles.stat}>
      <Counter
        value={value}
        suffix={suffix}
        className={`${styles.value} ${highlight ? styles.accent : ''}`}
      />
      <span className={`mono-label ${styles.label}`}>{label}</span>
      {trend && <Sparkline data={trend} highlight={highlight} />}
    </div>
  );
}
