import { BookingCard } from '../components/BookingCard';
import { Card } from '../components/Card';
import { HudPanel } from '../components/HudPanel';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';
import headshot from '../assets/eduardo-gomez.jpg';
import styles from './About.module.css';

export default function About() {
  const { t } = useI18n();
  useDocumentTitle(t.about.pageTitle);
  return (
    <>
      <Section
        id="about"
        level={1}
        eyebrow={t.nav.about}
        title={t.about.pageTitle}
        lead={t.about.pageLead}
      >
        <div className={styles.layout}>
          <Reveal>
            <HudPanel as="figure" title="EG.01" highlight className={styles.figure}>
              <img
                className={styles.headshot}
                src={headshot}
                alt={t.about.headshotAlt}
                width={1000}
                height={730}
                loading="lazy"
              />
              <figcaption className="mono-label">{t.about.headshot}</figcaption>
            </HudPanel>
          </Reveal>
          <Reveal delay={100}>
            <div className={styles.prose}>
              {t.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
      <Section id="principles" title={t.about.principlesTitle}>
        <ul className="grid">
          {t.about.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80}>
              <Card as="article">
                <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section id="book" eyebrow={t.sections.bookEyebrow} title={t.common.startConversation}>
        <BookingCard headingLevel={3} />
      </Section>
    </>
  );
}
