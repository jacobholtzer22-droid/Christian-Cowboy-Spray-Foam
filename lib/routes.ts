import { config } from './config'
import { areaPath, LOCALES, pagePath, servicePath, type Locale, type StaticPage } from './i18n/locale'

/**
 * Every public route on the site, per language, derived from the same config
 * arrays that drive generateStaticParams. sitemap.ts and llms.txt read this, so
 * the sitemap cannot list a route that does not exist or miss one that does.
 */
export const STATIC_PAGES: readonly StaticPage[] = [
  'home',
  'services',
  'how',
  'why',
  'serviceAreas',
  'faq',
  'quote',
  'contact',
  'privacy',
]

export function staticRoutes(locale: Locale): string[] {
  return STATIC_PAGES.map((p) => pagePath(locale, p))
}

export function serviceRoutes(locale: Locale): string[] {
  return config.services.map((s) => servicePath(locale, s.slug))
}

export function areaRoutes(locale: Locale): string[] {
  return config.serviceAreas.map((a) => areaPath(locale, a.slug))
}

export function routesFor(locale: Locale): string[] {
  return [...staticRoutes(locale), ...serviceRoutes(locale), ...areaRoutes(locale)]
}

export function allRoutes(): string[] {
  return LOCALES.flatMap((l) => routesFor(l))
}
