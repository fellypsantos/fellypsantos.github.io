import pt from './content/pt';
import en from './content/en';
import { localeHome, type Locale } from './content/shared';

export type { Locale };
export type { Content, Project } from './content/pt';

/** O idioma vem do <html lang> de cada página (index.html = pt, en/index.html = en). */
export const locale: Locale = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'pt';
export const otherLocale: Locale = locale === 'en' ? 'pt' : 'en';

export const t = locale === 'en' ? en : pt;
export const other = locale === 'en' ? pt : en;

/** Link do botão de idioma: a escolha vai na URL e o script do <head> a memoriza. */
export const switchHref = (l: Locale) => `${localeHome[l]}?lang=${l}`;

const STORAGE_KEY = 'lang';

/** Grava a escolha explícita do visitante (o script do <head> respeita essa escolha). */
export function rememberLocale(l: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, l);
  } catch {}
}
