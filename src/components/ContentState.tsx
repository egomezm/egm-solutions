import styles from './ContentState.module.css';

export interface ContentStateProps {
  /** `loading` shows a polite status message; `error` shows an alert. */
  status: 'loading' | 'error';
  /** Translated message to display. */
  message: string;
}

/** Placeholder shown while a content file loads, or when it fails to load. */
export function ContentState({ status, message }: ContentStateProps) {
  return (
    <p
      className={`${styles.state} mono-label`}
      role={status === 'error' ? 'alert' : 'status'}
      data-status={status}
    >
      {message}
    </p>
  );
}
