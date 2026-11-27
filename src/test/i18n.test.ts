import { readFileSync } from 'node:fs';
import { dictionaries, format } from '../i18n';

function shape(v: unknown): unknown {
  if (Array.isArray(v)) return { len: v.length, item: v.length ? shape(v[0]) : null };
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  }
  return typeof v;
}

describe('i18n', () => {
  it('has identical structure in English and Spanish', () => {
    expect(shape(dictionaries.es)).toEqual(shape(dictionaries.en));
  });

  it('keeps case-study and skill ids aligned across languages', () => {
    for (const file of ['egm-portfolio.json', 'egm-services.json']) {
      const json = JSON.parse(readFileSync(`public/data/${file}`, 'utf8'));
      expect(shape(json.es)).toEqual(shape(json.en));
    }
    expect(Object.keys(dictionaries.es.credentials.skills)).toEqual(
      Object.keys(dictionaries.en.credentials.skills),
    );
  });

  it('formats placeholders', () => {
    expect(format('From {month}', { month: 'May' })).toBe('From May');
    expect(format('Keep {unknown}', {})).toBe('Keep {unknown}');
  });
});
