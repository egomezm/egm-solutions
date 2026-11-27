import styles from './SkillMeter.module.css';

export interface SkillMeterProps {
  name: string;
  /** 1–5 proficiency. */
  level: number;
  /** Text label of the level, e.g. "Advanced". */
  levelLabel: string;
  /** Suffix for the scale used by screen readers, e.g. "out of 5". */
  scaleLabel: string;
}

/** Five-segment proficiency meter, exposed to assistive tech as readable text. */
export function SkillMeter({ name, level, levelLabel, scaleLabel }: SkillMeterProps) {
  return (
    <div className={styles.row}>
      <span className={styles.name}>{name}</span>
      <span className={styles.segments} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`${styles.seg} ${n <= level ? styles.on : ''}`}
            style={{ transitionDelay: `${n * 70}ms` }}
          />
        ))}
      </span>
      <span className={`mono-label ${styles.level}`}>{levelLabel}</span>
      <span className="visually-hidden">{`${level} ${scaleLabel}`}</span>
    </div>
  );
}
