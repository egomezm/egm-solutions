import { BookingCard } from '../components/BookingCard';
import { Button } from '../components/Button';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { Card } from '../components/Card';
import { FitList } from '../components/FitList';
import { ContentState } from '../components/ContentState';
import { Hero } from '../components/Hero';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { ServiceCard } from '../components/ServiceCard';
import { useContent } from '../hooks/useContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Home() {
  const { t } = useI18n();
  const services = useContent('egm-services.json');
  const portfolio = useContent('egm-portfolio.json');
  const sv = services.data;
  const pf = portfolio.data;
  const state = (c: { loading: boolean }) => (
    <ContentState
      status={c.loading ? 'loading' : 'error'}
      message={c.loading ? t.common.loading : t.common.loadError}
    />
  );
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
        {!sv ? (
          state(services)
        ) : (
          <>
            <ul className="grid">
              {sv.items.slice(0, 3).map((s, i) => (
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
          </>
        )}
      </Section>
      <Section
        id="work"
        eyebrow={t.sections.workEyebrow}
        title={t.sections.workTitle}
        lead={t.sections.workLead}
      >
        {!pf ? (
          state(portfolio)
        ) : (
          <>
            <div className="grid">
              {pf.items.slice(0, 3).map((s, i) => (
                <Reveal key={s.id} delay={i * 80}>
                  <CaseStudyCard
                    study={s}
                    sections={pf.sections}
                    metricsLabel={pf.metricsLabel}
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
          </>
        )}
      </Section>
      <Section
        id="fit"
        eyebrow={t.sections.fitEyebrow}
        title={t.sections.fitTitle}
        lead={t.sections.fitLead}
      >
        {!sv ? (
          state(services)
        ) : (
          <div className="grid grid-2">
            <Reveal>
              <FitList
                tone="match"
                title={sv.fit.bestTitle}
                status={sv.fit.bestStatus}
                items={sv.fit.best}
              />
            </Reveal>
            <Reveal delay={100}>
              <FitList
                tone="nomatch"
                title={sv.fit.notTitle}
                status={sv.fit.notStatus}
                items={sv.fit.not}
              />
            </Reveal>
          </div>
        )}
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
