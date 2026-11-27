import { BookingCard } from '../components/BookingCard';
import { Button } from '../components/Button';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { Card } from '../components/Card';
import { FitList } from '../components/FitList';
import { Hero } from '../components/Hero';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { ServiceCard } from '../components/ServiceCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Home() {
  const { t } = useI18n();
  useDocumentTitle();
  return (
    <>
      <Hero />
      <Section
        id="services"
        eyebrow={t.sections.servicesEyebrow}
        title={t.sections.servicesTitle}
        lead={t.sections.servicesLead}
      >
        <ul className="grid">
          {t.services.items.slice(0, 3).map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 80}>
              <ServiceCard
                index={String(i + 1).padStart(2, '0')}
                title={s.title}
                description={s.desc}
                points={s.points}
              />
            </Reveal>
          ))}
        </ul>
        <div className="cta-row">
          <Button to="/services">{t.nav.services}</Button>
        </div>
      </Section>
      <Section
        id="work"
        eyebrow={t.sections.workEyebrow}
        title={t.sections.workTitle}
        lead={t.sections.workLead}
      >
        <div className="grid">
          {t.portfolio.items.slice(0, 3).map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <CaseStudyCard
                study={s}
                sections={t.portfolio.sections}
                metricsLabel={t.portfolio.metricsLabel}
                expandLabel={t.common.expand}
                collapseLabel={t.common.close}
                openPageLabel={t.common.openPage}
              />
            </Reveal>
          ))}
        </div>
        <div className="cta-row">
          <Button to="/portfolio">{t.nav.portfolio}</Button>
        </div>
      </Section>
      <Section
        id="fit"
        eyebrow={t.sections.fitEyebrow}
        title={t.sections.fitTitle}
        lead={t.sections.fitLead}
      >
        <div className="grid grid-2">
          <Reveal>
            <FitList
              tone="match"
              title={t.fit.bestTitle}
              status={t.fit.bestStatus}
              items={t.fit.best}
            />
          </Reveal>
          <Reveal delay={100}>
            <FitList
              tone="nomatch"
              title={t.fit.notTitle}
              status={t.fit.notStatus}
              items={t.fit.not}
            />
          </Reveal>
        </div>
      </Section>
      <Section
        id="testimonials"
        eyebrow={t.sections.testimonialsEyebrow}
        title={t.sections.testimonialsTitle}
      >
        <ul className="grid grid-2">
          {t.testimonials.items.map((q, i) => (
            <Reveal as="li" key={i} delay={i * 80}>
              <Card as="blockquote">
                <p>{q.quote}</p>
                <footer className="mono-label">
                  {q.name} · {q.role}
                </footer>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section id="book" eyebrow={t.sections.bookEyebrow} title={t.common.startConversation}>
        <Reveal>
          <BookingCard headingLevel={3} />
        </Reveal>
      </Section>
    </>
  );
}
