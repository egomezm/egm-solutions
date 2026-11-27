import { stats } from '../data/stats';
import { useI18n } from '../hooks/useI18n';
import { AvailabilityBadge } from './AvailabilityBadge';
import { Badge } from './Badge';
import { Button } from './Button';
import { HudPanel } from './HudPanel';
import { LogoMark } from './LogoMark';
import { NeuralCanvas } from './NeuralCanvas';
import { StatCounter } from './StatCounter';
import styles from './Hero.module.css';

/** Landing hero: neural-network canvas, animated logo, headline, CTAs and a HUD stats overlay. */
export function Hero() {
  const { t } = useI18n();
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.canvasWrap}>
        <NeuralCanvas label={t.hero.canvasLabel} />
      </div>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <div className={styles.eyebrowRow}>
            <LogoMark size={56} animate />
            <p className={`mono-label ${styles.eyebrow}`}>{t.hero.eyebrow}</p>
          </div>
          <h1 id="hero-title" className={styles.title}>
            {t.hero.title}
          </h1>
          <p className={styles.tagline}>{t.hero.tagline}</p>
          <p className={styles.lead}>{t.hero.lead}</p>
          <div className={styles.availability}>
            <AvailabilityBadge />
          </div>
          <div className={styles.ctas}>
            <Button to="/contact" variant="primary" size="l">
              {t.hero.ctaPrimary}
            </Button>
            <Button to="/portfolio" size="l">
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>
        <HudPanel
          as="aside"
          title={t.hero.hudTitle}
          status={<Badge dot>{t.hero.hudOnline}</Badge>}
          className={styles.hud}
        >
          <p className={`mono-label ${styles.caption}`}>{t.hero.hudCaption}</p>
          <div className={styles.stats}>
            {stats.map((s) => (
              <StatCounter
                key={s.id}
                value={s.value}
                suffix={s.suffix}
                label={t.stats[s.id]}
                trend={s.trend}
                highlight={s.highlight}
              />
            ))}
          </div>
        </HudPanel>
      </div>
    </section>
  );
}
