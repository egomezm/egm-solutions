import { CaseStudyCard } from '../components/CaseStudyCard';
import { ContentState } from '../components/ContentState';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { useContent } from '../hooks/useContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Portfolio() {
  const { t } = useI18n();
  const { data, loading, error } = useContent('egm-portfolio.json');
  useDocumentTitle(data?.pageTitle ?? t.nav.portfolio);
  if (!data) {
    return (
      <Section id="portfolio" level={1} eyebrow={t.nav.portfolio} title={t.nav.portfolio}>
        <ContentState
          status={error ? 'error' : 'loading'}
          message={loading ? t.common.loading : t.common.loadError}
        />
      </Section>
    );
  }
  return (
    <Section
      id="portfolio"
      level={1}
      eyebrow={t.nav.portfolio}
      title={data.pageTitle}
      lead={data.pageLead}
    >
      <div className="grid">
        {data.items.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 80}>
            <CaseStudyCard
              study={s}
              sections={data.sections}
              metricsLabel={data.metricsLabel}
              expandLabel={t.common.expand}
              collapseLabel={t.common.close}
              openPageLabel={t.common.openPage}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
