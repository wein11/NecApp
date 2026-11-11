import es from './es';
import en from './en';
import pt from './pt';
import type { ProductSlug } from '../config';

export const langs = ['es', 'en', 'pt'] as const;
export type Lang = (typeof langs)[number];

const dicts = { es, en, pt };
export const t = (lang: Lang) => dicts[lang];

export const htmlLang: Record<Lang, string> = { es: 'es', en: 'en', pt: 'pt-BR' };
export const ogLocale: Record<Lang, string> = { es: 'es_AR', en: 'en_US', pt: 'pt_BR' };

const productBase: Record<Lang, string> = {
  es: '/productos/',
  en: '/en/products/',
  pt: '/pt/produtos/',
};

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : `/${lang}/`);
export const productPath = (lang: Lang, slug: ProductSlug) => `${productBase[lang]}${slug}/`;

export type SolutionId = 'vestibular' | 'motion';
export const solutionIds: SolutionId[] = ['vestibular', 'motion'];

export const solutionSlug: Record<Lang, Record<SolutionId, string>> = {
  es: { vestibular: 'vestibular', motion: 'movimiento' },
  en: { vestibular: 'vestibular', motion: 'motion' },
  pt: { vestibular: 'vestibular', motion: 'movimento' },
};

const solutionBase: Record<Lang, string> = {
  es: '/soluciones/',
  en: '/en/solutions/',
  pt: '/pt/solucoes/',
};

export const solutionPath = (lang: Lang, id: SolutionId) => `${solutionBase[lang]}${solutionSlug[lang][id]}/`;

export const productSlugs: ProductSlug[] = ['anna', 'thera', 'captureu', 'nexus', 'reports', 'polygon'];
