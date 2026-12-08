import type { Locale } from './locale'

/**
 * Every fixed UI word on the site, in both languages. Facts (phone, address,
 * names of towns) never live here; they come from config. Spanish is written as
 * natural Texas Spanish in the "usted" form.
 */
export interface UiStrings {
  skip: string
  nav: { home: string; services: string; how: string; why: string; areas: string; faq: string }
  menu: string
  closeMenu: string
  call: string
  quoteCta: string
  offerCta: string
  languageSwitch: { label: string; short: string; aria: string; lang: string }
  seeAll: string
  footer: {
    contact: string
    quickLinks: string
    areas: string
    viewAllAreas: string
    rights: (year: number, name: string) => string
    privacy: string
    cookies: string
    siteBy: string
    hoursFmt: (day: string, open: string, close: string) => string
  }
  callAria: (name: string, phone: string) => string
  home: string
  atAGlance: string
  processLink: string
  recentWork: string
  workIntro: string
  openPhoto: string
  closePhoto: string
  nextPhoto: string
  prevPhoto: string
  whatWeInstall: string
  otherServices: string
  servicesIn: (area: string) => string
  nearbyAreas: string
  whereWeWork: string
  countySuffix: (county: string) => string
  requestQuote: string
  fromPrice: (n: number) => string
  pricing: string
  pricingIs: (note: string) => string
  questionsFor: (name: string) => string
  faqHeading: string
  reach: (name: string) => string
  phone: string
  email: string
  address: string
  hours: string
  yearsInBusiness: (n: number) => string
  fullyInsured: string
  license: (n: string) => string
  showing: string
  bestFor: string
  insulationTypes: string
  showingTab: (name: string) => string
  loadingTab: (name: string) => string
  notFound: { title: string; body: string; home: string; contact: string }
  stats: { years: string; services: string; areas: string; inspection: string; free: string }
  crumbs: { home: string; services: string; how: string; why: string; areas: string; faq: string; quote: string; contact: string; privacy: string }
  quickLinksQuote: string
}

const EN: UiStrings = {
  skip: 'Skip to content',
  nav: { home: 'Home', services: 'Services', how: 'How It Works', why: 'Why Cowboy Spray Foam', areas: 'Service Areas', faq: 'FAQ' },
  menu: 'Menu',
  closeMenu: 'Close menu',
  call: 'Call',
  quoteCta: 'Get a Free Estimate',
  offerCta: 'Book My Free Inspection',
  languageSwitch: { label: 'Español', short: 'ES', aria: 'Ver este sitio en español', lang: 'es' },
  seeAll: 'See all',
  footer: {
    contact: 'Contact',
    quickLinks: 'Quick Links',
    areas: 'Service Areas',
    viewAllAreas: 'View All Areas',
    rights: (y, n) => `© ${y} ${n}. All rights reserved.`,
    privacy: 'Privacy Policy',
    cookies: 'Cookie settings',
    siteBy: 'Site by Align and Acquire',
    hoursFmt: (d, o, c) => `${d}: ${o} to ${c}`,
  },
  callAria: (n, p) => `Call ${n} at ${p}`,
  home: 'Home',
  atAGlance: 'At a glance',
  processLink: 'See how an insulation job runs start to finish',
  recentWork: 'Recent work',
  workIntro: 'A few jobs from around Fort Worth, Dallas and Wise County: houses, shops, barns and metal buildings.',
  openPhoto: 'Open photo larger',
  closePhoto: 'Close photo',
  nextPhoto: 'Next photo',
  prevPhoto: 'Previous photo',
  whatWeInstall: 'What we install',
  otherServices: 'Other Services',
  servicesIn: (a) => `Insulation services in ${a}`,
  nearbyAreas: 'Nearby Areas',
  whereWeWork: 'Where We Work',
  countySuffix: (c) => `${c} County`,
  requestQuote: 'Request a quote',
  fromPrice: (n) => `From $${n}`,
  pricing: 'Pricing',
  pricingIs: (note) => `Pricing is ${note}.`,
  questionsFor: (n) => `${n} Questions`,
  faqHeading: 'Frequently Asked Questions',
  reach: (n) => `Reach ${n}`,
  phone: 'Phone',
  email: 'Email',
  address: 'Address',
  hours: 'Hours',
  yearsInBusiness: (n) => `${n} years in business`,
  fullyInsured: 'Fully insured',
  license: (n) => `License ${n}`,
  showing: 'Showing',
  bestFor: 'Best for',
  insulationTypes: 'Insulation types',
  showingTab: (n) => `Showing ${n}`,
  loadingTab: (n) => `Loading ${n}`,
  notFound: {
    title: 'Page not found',
    body: 'That page does not exist. Head back to the homepage or get in touch.',
    home: 'Home',
    contact: 'Contact',
  },
  stats: { years: 'Years in business', services: 'Services', areas: 'Cities with their own page', inspection: 'Inspection and estimate', free: 'Free' },
  crumbs: { home: 'Home', services: 'Services', how: 'How It Works', why: 'Why Cowboy Spray Foam', areas: 'Service Areas', faq: 'FAQ', quote: 'Get a Free Estimate', contact: 'Contact', privacy: 'Privacy Policy' },
  quickLinksQuote: 'Request a Free Insulation Estimate',
}

const ES: UiStrings = {
  skip: 'Saltar al contenido',
  nav: { home: 'Inicio', services: 'Servicios', how: 'Cómo Funciona', why: 'Por Qué Elegirnos', areas: 'Zonas', faq: 'Preguntas' },
  menu: 'Menú',
  closeMenu: 'Cerrar menú',
  call: 'Llamar',
  quoteCta: 'Cotización Gratis',
  offerCta: 'Reservar Mi Inspección Gratis',
  languageSwitch: { label: 'English', short: 'EN', aria: 'View this site in English', lang: 'en' },
  seeAll: 'Ver todo',
  footer: {
    contact: 'Contacto',
    quickLinks: 'Enlaces Rápidos',
    areas: 'Zonas de Servicio',
    viewAllAreas: 'Ver Todas las Zonas',
    rights: (y, n) => `© ${y} ${n}. Todos los derechos reservados.`,
    privacy: 'Política de Privacidad',
    cookies: 'Configuración de cookies',
    siteBy: 'Sitio por Align and Acquire',
    hoursFmt: (d, o, c) => `${d}: de ${o} a ${c}`,
  },
  callAria: (n, p) => `Llamar a ${n} al ${p}`,
  home: 'Inicio',
  atAGlance: 'De un vistazo',
  processLink: 'Vea cómo es un trabajo de aislamiento de principio a fin',
  recentWork: 'Trabajos recientes',
  workIntro: 'Algunos trabajos por Fort Worth, Dallas y el condado de Wise: casas, talleres, graneros y edificios metálicos.',
  openPhoto: 'Abrir foto en grande',
  closePhoto: 'Cerrar foto',
  nextPhoto: 'Foto siguiente',
  prevPhoto: 'Foto anterior',
  whatWeInstall: 'Lo que hacemos',
  otherServices: 'Otros Servicios',
  servicesIn: (a) => `Servicios de aislamiento en ${a}`,
  nearbyAreas: 'Zonas Cercanas',
  whereWeWork: 'Dónde Trabajamos',
  countySuffix: (c) => `Condado de ${c}`,
  requestQuote: 'Pida una cotización',
  fromPrice: (n) => `Desde $${n}`,
  pricing: 'Precio',
  pricingIs: (note) => `El precio ${note}.`,
  questionsFor: (n) => `Preguntas sobre ${n}`,
  faqHeading: 'Preguntas Frecuentes',
  reach: (n) => `Comuníquese con ${n}`,
  phone: 'Teléfono',
  email: 'Correo',
  address: 'Dirección',
  hours: 'Horario',
  yearsInBusiness: (n) => `${n} años de experiencia`,
  fullyInsured: 'Con seguro completo',
  license: (n) => `Licencia ${n}`,
  showing: 'Mostrando',
  bestFor: 'Ideal para',
  insulationTypes: 'Tipos de aislamiento',
  showingTab: (n) => `Mostrando ${n}`,
  loadingTab: (n) => `Cargando ${n}`,
  notFound: {
    title: 'Página no encontrada',
    body: 'Esa página no existe. Regrese al inicio o comuníquese con nosotros.',
    home: 'Inicio',
    contact: 'Contacto',
  },
  stats: { years: 'Años de experiencia', services: 'Servicios', areas: 'Ciudades con su propia página', inspection: 'Inspección y cotización', free: 'Gratis' },
  crumbs: { home: 'Inicio', services: 'Servicios', how: 'Cómo Funciona', why: 'Por Qué Cowboy Spray Foam', areas: 'Zonas de Servicio', faq: 'Preguntas', quote: 'Cotización Gratis', contact: 'Contacto', privacy: 'Política de Privacidad' },
  quickLinksQuote: 'Pida una Cotización Gratis de Aislamiento',
}

export function ui(locale: Locale): UiStrings {
  return locale === 'es' ? ES : EN
}
