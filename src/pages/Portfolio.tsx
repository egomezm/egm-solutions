import { CaseStudyCard } from '../components/CaseStudyCard';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Portfolio() {
  const { t } = useI18n();
  useDocumentTitle(t.portfolio.pageTitle);
  return (
    <Section
      id="portfolio"
      level={1}
      eyebrow={t.nav.portfolio}
      title={t.portfolio.pageTitle}
      lead={t.portfolio.pageLead}
    >
      <div className="grid">
        {t.portfolio.items.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 80}>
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
    </Section>
  );
}
