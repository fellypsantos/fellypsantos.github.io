/** Dados que não mudam entre idiomas. */

export type Locale = 'pt' | 'en';

export const SITE_URL = 'https://fellypsantos.github.io';

export const localeHome: Record<Locale, string> = { pt: '/', en: '/en/' };

export const personalLinks = {
  github: 'https://github.com/fellypsantos',
  linkedin: 'https://www.linkedin.com/in/fellypsantos',
  email: 'fellypsantos2011@gmail.com',
};

export const companyLogo = '/brand/fenrir-logo-white.svg';

export const apps = {
  mosaiko: {
    icon: '/apps/mosaiko/icon.webp',
    play: 'https://play.google.com/store/apps/details?id=br.com.fenrirsistemas.mosaiko',
    site: 'https://mosaiko.fenrirsistemas.com.br/',
    accent: { from: '#6366f1', to: '#facc15', soft: 'rgba(99,102,241,0.35)' },
  },
  pratoleve: {
    icon: '/apps/pratoleve/icon.webp',
    play: 'https://play.google.com/store/apps/details?id=com.santos.fellyp.contadorcalorias',
    site: 'https://pratoleve.fenrirsistemas.com.br/',
    accent: { from: '#f97316', to: '#fcd34d', soft: 'rgba(249,115,22,0.32)' },
  },
  whatstap: {
    icon: '/apps/whatstap/icon.webp',
    play: 'https://play.google.com/store/apps/details?id=com.fellypsantos.whatstap',
    github: 'https://github.com/fellypsantos/whatstap',
    accent: { from: '#10b981', to: '#5eead4', soft: 'rgba(16,185,129,0.32)' },
  },
};

/** Screenshots da Play Store no idioma da página. */
export const shots = (slug: keyof typeof apps, locale: Locale) =>
  Array.from({ length: 6 }, (_, i) => `/apps/${slug}/${locale === 'en' ? 'en/' : ''}s${i + 1}.webp`);

export const repo = (name: string) => `https://github.com/fellypsantos/${name}`;
