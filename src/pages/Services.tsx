import { BookingCard } from '../components/BookingCard';
import { EngagementTable } from '../components/EngagementTable';
import { FitList } from '../components/FitList';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { ServiceCard } from '../components/ServiceCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Services() {
  const { t } = useI18n();
  useDocumentTitle(t.services.pageTitle);
  return (
    <>
      <Section
        id="services"
        level={1}
        eyebrow={t.nav.services}
        title={t.services.pageTitle}
        lead={t.services.pageLead}
      >
        <ul className="grid">
          {t.services.items.map((s, i) => (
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
      <Section id="engagement" title={t.engagement.title} lead={t.engagement.lead}>
        <Reveal>
          <EngagementTable
            caption={t.engagement.caption}
            columns={t.engagement.columns}
            rows={t.engagement.rows}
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
      <Section id="book" eyebrow={t.sections.bookEyebrow} title={t.common.startConversation}>
        <Reveal>
          <BookingCard headingLevel={3} />
        </Reveal>
      </Section>
    </>
  );
}
