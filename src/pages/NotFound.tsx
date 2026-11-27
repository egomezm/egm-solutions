import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function NotFound() {
  const { t } = useI18n();
  useDocumentTitle(t.common.notFoundTitle);
  return (
    <Section
      id="nf"
      level={1}
      eyebrow="404"
      title={t.common.notFoundTitle}
      lead={t.common.notFoundBody}
    >
      <Button to="/">{t.common.goHome}</Button>
    </Section>
  );
}
