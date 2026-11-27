import { Link, useParams } from 'react-router-dom';
import { BookingCard } from '../components/BookingCard';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { ContentState } from '../components/ContentState';
import { Section } from '../components/Section';
import { useContent } from '../hooks/useContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function CaseStudyPage() {
  const { id } = useParams();
  const { t } = useI18n();
  const { data, loading, error } = useContent('egm-portfolio.json');
  const study = data?.items.find((s) => s.id === id);
  useDocumentTitle(study?.title ?? data?.pageTitle ?? t.nav.portfolio);

  if (!data) {
    return (
      <Section id="case" level={1} title={t.nav.portfolio}>
        <ContentState
          status={error ? 'error' : 'loading'}
          message={loading ? t.common.loading : t.common.loadError}
        />
      </Section>
    );
  }
  if (!study) {
    return (
      <Section id="case" level={1} title={data.notFound}>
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
          sections={data.sections}
          metricsLabel={data.metricsLabel}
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
