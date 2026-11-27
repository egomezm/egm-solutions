/** Single place to edit availability, booking and contact settings. */
export type AvailabilityStatus = 'open' | 'limited' | 'closed';

export const siteConfig = {
  availability: {
    /** 'open' | 'limited' | 'closed' */
    status: 'open' as AvailabilityStatus,
    /** Shown in the availability badge. Replace the placeholder. */
    month: '[Month YYYY]',
  },
  /** 15-minute intro-call scheduling link. Replace with the real calendar URL. */
  calendarUrl: 'https://cal.example.com/egm-solutions/intro-15',
  /** Public contact form endpoint comes from VITE_CONTACT_ENDPOINT (see .env.example). */
} as const;
