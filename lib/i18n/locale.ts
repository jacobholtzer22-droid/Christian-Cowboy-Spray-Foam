/**
 * Locales and the route table. English lives at the root (unchanged URLs);
 * Spanish lives under /es with translated path words. Every path on the site is
 * built by pagePath(), so a link can only point at a route that exists, and the
 * language switch can find the matching page in the other language.
 */
export type Locale = 'en' | 'es'
export const LOCALES: readonly Locale[] = ['en', 'es']

export type StaticPage =
  | 'home'
  | 'services'
  | 'how'
  | 'why'
  | 'serviceAreas'
  | 'faq'
  | 'quote'
  | 'contact'
  | 'privacy'

export const STATIC_PATHS: Record<StaticPage, Record<Locale, string>> = {
  home: { en: '/', es: '/es' },
  services: { en: '/services', es: '/es/servicios' },
  how: { en: '/how-it-works', es: '/es/como-funciona' },
  why: { en: '/why-cowboy-spray-foam', es: '/es/por-que-cowboy-spray-foam' },
  serviceAreas: { en: '/service-areas', es: '/es/zonas-de-servicio' },
  faq: { en: '/faq', es: '/es/preguntas-frecuentes' },
  quote: { en: '/quote', es: '/es/cotizacion' },
  contact: { en: '/contact', es: '/es/contacto' },
  privacy: { en: '/privacy-policy', es: '/es/politica-de-privacidad' },
}

/** English service slug -> Spanish service slug. The English slug is the key everywhere else. */
export const SERVICE_SLUG_ES: Record<string, string> = {
  'open-cell-spray-foam': 'espuma-celda-abierta',
  'closed-cell-spray-foam': 'espuma-celda-cerrada',
  'blown-in-insulation': 'aislamiento-soplado',
  'batt-insulation': 'aislamiento-en-mantas',
  'insulation-removal': 'retiro-de-aislamiento',
  'popcorn-ceiling-removal': 'quitar-techo-de-palomitas',
}

const SERVICES_BASE: Record<Locale, string> = { en: '/services', es: '/es/servicios' }
const AREAS_BASE: Record<Locale, string> = { en: '/areas', es: '/es/zonas' }

export function servicePath(locale: Locale, slug: string): string {
  const leaf = locale === 'es' ? (SERVICE_SLUG_ES[slug] ?? slug) : slug
  return `${SERVICES_BASE[locale]}/${leaf}`
}

export function areaPath(locale: Locale, slug: string): string {
  return `${AREAS_BASE[locale]}/${slug}`
}

export function pagePath(locale: Locale, page: StaticPage): string {
  return STATIC_PATHS[page][locale]
}

export function localeOfPath(pathname: string | null): Locale {
  if (!pathname) return 'en'
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en'
}

function clean(pathname: string): string {
  return pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

/**
 * The same page in the other language. Unknown paths fall back to the other
 * language's home, so the switch always lands somewhere real.
 */
export function counterpart(pathname: string | null): { locale: Locale; path: string } {
  const here = localeOfPath(pathname)
  const other: Locale = here === 'en' ? 'es' : 'en'
  const p = clean(pathname ?? '/')
  for (const key of Object.keys(STATIC_PATHS) as StaticPage[]) {
    if (STATIC_PATHS[key][here] === p) return { locale: other, path: STATIC_PATHS[key][other] }
  }
  if (p.startsWith(`${SERVICES_BASE[here]}/`)) {
    const leaf = p.slice(SERVICES_BASE[here].length + 1)
    if (here === 'en') return { locale: other, path: servicePath('es', leaf) }
    const en = Object.entries(SERVICE_SLUG_ES).find(([, es]) => es === leaf)?.[0]
    if (en) return { locale: other, path: servicePath('en', en) }
  }
  if (p.startsWith(`${AREAS_BASE[here]}/`)) {
    const leaf = p.slice(AREAS_BASE[here].length + 1)
    return { locale: other, path: areaPath(other, leaf) }
  }
  return { locale: other, path: STATIC_PATHS.home[other] }
}

/** BCP 47 tags: html lang, og:locale, hreflang. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', es: 'es' }
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_US' }
export const IN_LANGUAGE: Record<Locale, string> = { en: 'en-US', es: 'es-US' }
