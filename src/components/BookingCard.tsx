import { siteConfig } from '../data/config';
import { useI18n } from '../hooks/useI18n';
import { Button } from './Button';
import { HudPanel } from './HudPanel';
import styles from './BookingCard.module.css';

export interface BookingCardProps {
  /** Heading level, defaults to 2. */
  headingLevel?: 2 | 3;
}

/** 15-minute intro-call booking panel; the link comes from src/data/config.ts. */
export function BookingCard({ headingLevel = 2 }: BookingCardProps) {
  const { t } = useI18n();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <HudPanel as="section" title="15:00" highlight>
      <div className={styles.body}>
        <div>
          <Heading className={styles.title}>{t.booking.title}</Heading>
          <p className={styles.text}>{t.booking.body}</p>
        </div>
        <div className={styles.cta}>
          <Button variant="primary" size="l" href={siteConfig.calendarUrl}>
            {t.booking.cta}
          </Button>
          <p className={`mono-label ${styles.note}`}>{t.booking.note}</p>
        </div>
      </div>
    </HudPanel>
  );
}
