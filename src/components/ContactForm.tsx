import { useId, useRef, useState, type FormEvent } from 'react';
import { ApiError } from '../api/client';
import { submitContact, type ContactPayload } from '../api/contact';
import { useI18n } from '../hooks/useI18n';
import { Button } from './Button';
import { HudPanel } from './HudPanel';
import styles from './ContactForm.module.css';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'no-endpoint';
type Errors = Partial<Record<'name' | 'email' | 'goal', string>>;

/** Project inquiry form (name, email, company, goal, budget range, timeline) with success/error states. */
export function ContactForm() {
  const { t } = useI18n();
  const f = t.contact.form;
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const payload: ContactPayload = {
      name: get('name'),
      email: get('email'),
      company: get('company'),
      goal: get('goal'),
      budget: get('budget'),
      timeline: get('timeline'),
    };
    const next: Errors = {};
    if (!payload.name) next.name = f.required;
    if (!payload.email) next.email = f.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) next.email = f.invalidEmail;
    if (!payload.goal) next.goal = f.required;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (['name', 'email', 'goal'] as const).find((k) => next[k]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (get('website')) {
      setStatus('success'); // honeypot filled: pretend success, send nothing
      return;
    }
    setStatus('sending');
    try {
      await submitContact(payload);
      setStatus('success');
      formRef.current?.reset();
    } catch (err) {
      setStatus(err instanceof ApiError && err.code === 'no-endpoint' ? 'no-endpoint' : 'error');
    }
  };

  const field = (name: 'name' | 'email' | 'goal') => ({
    id: `${uid}-${name}`,
    name,
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-err` : undefined,
  });
  const err = (name: 'name' | 'email' | 'goal') =>
    errors[name] && (
      <span id={`${uid}-${name}-err`} className={styles.error}>
        {errors[name]}
      </span>
    );

  return (
    <HudPanel as="section" title="INQUIRY.FORM">
      <h2 className={styles.title}>{f.title}</h2>
      <form ref={formRef} onSubmit={onSubmit} noValidate className={styles.form}>
        <div className={styles.field}>
          <label htmlFor={`${uid}-name`}>
            {f.name} <span aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" required {...field('name')} />
          {err('name')}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${uid}-email`}>
            {f.email} <span aria-hidden="true">*</span>
          </label>
          <input type="email" autoComplete="email" required {...field('email')} />
          {err('email')}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${uid}-company`}>{f.company}</label>
          <input id={`${uid}-company`} name="company" type="text" autoComplete="organization" />
        </div>
        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor={`${uid}-goal`}>
            {f.goal} <span aria-hidden="true">*</span>
          </label>
          <textarea rows={5} required {...field('goal')} />
          {err('goal')}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${uid}-budget`}>{f.budget}</label>
          <select id={`${uid}-budget`} name="budget" defaultValue="">
            <option value="">{f.choose}</option>
            {f.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${uid}-timeline`}>{f.timeline}</label>
          <select id={`${uid}-timeline`} name="timeline" defaultValue="">
            <option value="">{f.choose}</option>
            {f.timelines.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className={styles.trap} aria-hidden="true">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className={`${styles.wide} ${styles.submit}`}>
          <Button type="submit" variant="primary" size="l" disabled={status === 'sending'}>
            {status === 'sending' ? f.sending : f.submit}
          </Button>
        </div>
        <div className={styles.wide} aria-live="polite">
          {status === 'success' && (
            <p className={`${styles.msg} ${styles.ok}`} role="status">
              <strong>{f.successTitle}.</strong> {f.successBody}
            </p>
          )}
          {status === 'error' && (
            <p className={`${styles.msg} ${styles.bad}`} role="alert">
              <strong>{f.errorTitle}.</strong> {f.errorBody}
            </p>
          )}
          {status === 'no-endpoint' && (
            <p className={`${styles.msg} ${styles.bad}`} role="alert">
              <strong>{f.errorTitle}.</strong> {f.noEndpoint}
            </p>
          )}
        </div>
      </form>
    </HudPanel>
  );
}
