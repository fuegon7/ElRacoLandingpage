import esLanding from '../../content/landing/es.json';
import caLanding from '../../content/landing/ca.json';
import enLanding from '../../content/landing/en.json';
import esMenu from '../../content/menu/es.json';
import caMenu from '../../content/menu/ca.json';
import enMenu from '../../content/menu/en.json';
import general from '../../content/business/general.json';
import { ui } from './ui';
import { withBase } from './urls';

export const languages = { ca: 'Català', es: 'Castellano', en: 'English' };
export type Locale = keyof typeof languages;
export type Page = 'home' | 'menu' | 'legal';
export type MenuItem = (typeof esMenu.categories)[number]['items'][number];

const landing = { es: esLanding, ca: caLanding, en: enLanding };
const menu = { es: esMenu, ca: caMenu, en: enMenu };

export function pagePath(locale: Locale, page: Page) {
  const base = locale === 'es' ? '/' : `/${locale}/`;
  if (page === 'legal') {
    const slug = { es: 'aviso-legal/', ca: 'avis-legal/', en: 'legal-notice/' };
    return base + slug[locale];
  }
  return page === 'home' ? base : base + (locale === 'en' ? 'menu/' : 'carta/');
}

export function pageUrl(locale: Locale, page: Page) {
  return withBase(pagePath(locale, page));
}

export function siteContent(locale: Locale) {
  const number = (general.phoneNumber ?? '').replace(/[\s()-]/g, '');
  const copy = landing[locale];
  return {
    t: ui[locale],
    landing: copy,
    showOffers: general.showOffers === true && Boolean(copy.offerName?.trim() || copy.offerText?.trim()),
    menu: menu[locale],
    general,
    phone: /^\+?\d{7,15}$/.test(number)
      ? { href: `tel:${number}`, label: general.phoneLabel || general.phoneNumber || number }
      : null,
  };
}
