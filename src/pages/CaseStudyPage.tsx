import { Link, useParams } from 'react-router-dom';
import { BookingCard } from '../components/BookingCard';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { Section } from '../components/Section';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function CaseStudyPage() {
  const { id } = useParams();
  const { t } = useI18n();
  const study = t.portfolio.items.find((s) => s.id === id);
  useDocumentTitle(study?.title ?? t.portfolio.pageTitle);

  if (!study) {
    return (
      <Section id="case" level={1} title={t.portfolio.notFound}>
        <Link to="/portfolio">{t.common.back}</Link>
      </Section>
    );
  }
  return (
    <>
      <section className="container" style={{ paddingTop: 'var(--space-6)' }}>
        <Link to="/portfolio">← {t.common.back}</Link>
      </section>
      <Section id="case" level={1} eyebrow={study.tag} title={study.title} lead={study.summary}>
        <CaseStudyCard
          key={study.id}
          study={study}
          sections={t.portfolio.sections}
          metricsLabel={t.portfolio.metricsLabel}
          expandLabel={t.common.expand}
          collapseLabel={t.common.close}
          defaultExpanded
          hideHeader
        />
      </Section>
      <Section id="book" eyebrow={t.sections.bookEyebrow} title={t.common.startConversation}>
        <BookingCard headingLevel={3} />
      </Section>
    </>
  );
}
