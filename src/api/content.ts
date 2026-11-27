import type { CaseStudy } from '../components/CaseStudyCard';
import type { EngagementRow } from '../components/EngagementTable';
import type { Lang } from '../i18n';
import { getJson } from './client';

/** Per-language shape of public/data/egm-services.json. */
export interface ServicesContent {
  pageTitle: string;
  pageLead: string;
  items: { id: string; title: string; desc: string; points: string[] }[];
  engagement: {
    title: string;
    lead: string;
    caption: string;
    columns: {
      model: string;
      bestFor: string;
      deliverables: string;
      timeline: string;
      startingAt: string;
    };
    rows: EngagementRow[];
  };
  fit: {
    bestTitle: string;
    bestStatus: string;
    best: string[];
    notTitle: string;
    notStatus: string;
    not: string[];
  };
}

/** Per-language shape of public/data/egm-portfolio.json. */
export interface PortfolioContent {
  pageTitle: string;
  pageLead: string;
  sections: { challenge: string; approach: string; solution: string; result: string };
  metricsLabel: string;
  notFound: string;
  items: CaseStudy[];
}

export interface ContentFiles {
  'egm-services.json': ServicesContent;
  'egm-portfolio.json': PortfolioContent;
}
export type ContentFile = keyof ContentFiles;
export type Localized<T> = Record<Lang, T>;

const pending = new Map<ContentFile, Promise<Localized<unknown>>>();
const loaded = new Map<ContentFile, Localized<unknown>>();

/** Fetches a static content file once and caches it for the session. */
export function loadContent<F extends ContentFile>(file: F): Promise<Localized<ContentFiles[F]>> {
  let p = pending.get(file);
  if (!p) {
    p = getJson<Localized<unknown>>(`${import.meta.env.BASE_URL}data/${file}`).then(
      (data) => {
        loaded.set(file, data);
        return data;
      },
      (err: unknown) => {
        pending.delete(file);
        throw err;
      },
    );
    pending.set(file, p);
  }
  return p as Promise<Localized<ContentFiles[F]>>;
}

export function getLoadedContent<F extends ContentFile>(
  file: F,
): Localized<ContentFiles[F]> | undefined {
  return loaded.get(file) as Localized<ContentFiles[F]> | undefined;
}
