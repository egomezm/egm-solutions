import { AvailabilityBadge } from '../components/AvailabilityBadge';
import { BookingCard } from '../components/BookingCard';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Contact() {
  const { t } = useI18n();
  useDocumentTitle(t.contact.pageTitle);
  return (
    <Section
      id="contact"
      level={1}
      eyebrow={t.nav.contact}
      title={t.contact.pageTitle}
      lead={t.contact.pageLead}
    >
      <div className="stack">
        <div>
          <AvailabilityBadge />
        </div>
        <Reveal>
          <BookingCard headingLevel={2} />
        </Reveal>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
