import { BookingCard } from '../components/BookingCard';
import { ContentState } from '../components/ContentState';
import { EngagementTable } from '../components/EngagementTable';
import { FitList } from '../components/FitList';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { ServiceCard } from '../components/ServiceCard';
import { useContent } from '../hooks/useContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Services() {
  const { t } = useI18n();
  const { data, loading, error } = useContent('egm-services.json');
  useDocumentTitle(data?.pageTitle ?? t.nav.services);
  if (!data) {
    return (
      <Section id="services" level={1} eyebrow={t.nav.services} title={t.nav.services}>
        <ContentState
          status={error ? 'error' : 'loading'}
          message={loading ? t.common.loading : t.common.loadError}
        />
      </Section>
    );
  }
  return (
    <>
      <Section
        id="services"
        level={1}
        eyebrow={t.nav.services}
        title={data.pageTitle}
        lead={data.pageLead}
      >
        <ul className="grid">
          {data.items.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 80}>
              <ServiceCard
                index={String(i + 1).padStart(2, '0')}
                title={s.title}
                description={s.desc}
                points={s.points}
              />
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section id="engagement" title={data.engagement.title} lead={data.engagement.lead}>
        <Reveal>
          <EngagementTable
            caption={data.engagement.caption}
            columns={data.engagement.columns}
            rows={data.engagement.rows}
          />
        </Reveal>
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
              title={data.fit.bestTitle}
              status={data.fit.bestStatus}
              items={data.fit.best}
            />
          </Reveal>
          <Reveal delay={100}>
            <FitList
              tone="nomatch"
              title={data.fit.notTitle}
              status={data.fit.notStatus}
              items={data.fit.not}
            />
          </Reveal>
        </div>
      </Section>
      <Section id="book" eyebrow={t.sections.bookEyebrow} title={t.common.startConversation}>
        <Reveal>
          <BookingCard headingLevel={3} />
        </Reveal>
      </Section>
    </>
  );
}
