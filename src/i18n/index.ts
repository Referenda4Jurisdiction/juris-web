import en from './en.json';
import gd from './gd.json';
import ga from './ga.json';
import cy from './cy.json';
import kw from './kw.json';
import gv from './gv.json';
import br from './br.json';
import eu from './eu.json';
import ca from './ca.json';
import fr from './fr.json';
import oc from './oc.json';
import es from './es.json';
import gl from './gl.json';
import it from './it.json';
import tr from './tr.json';

export const defaultLocale = 'en';

export const locales = ['en', 'gd', 'ga', 'cy', 'kw', 'gv', 'br', 'eu', 'ca', 'fr', 'oc', 'es', 'gl', 'it', 'tr'] as const;
export type Locale = (typeof locales)[number];

type Dict = Record<string, unknown>;

const dictionaries: Record<Locale, Dict> = {
  en, gd, ga, cy, kw, gv, br, eu, ca, fr, oc, es, gl, it, tr,
};

/** Look up a UI string, falling back to English when a locale has not been translated yet. */
export function t(key: string, locale: Locale = defaultLocale): string {
  const local = dictionaries[locale]?.[key];
  if (typeof local === 'string') return local;
  const fallback = (en as Dict)[key];
  return typeof fallback === 'string' ? fallback : key;
}
