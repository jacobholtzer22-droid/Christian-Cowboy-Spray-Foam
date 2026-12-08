import { config } from '@/lib/config'
import { pagePath, SERVICE_SLUG_ES, servicePath, areaPath, type Locale, type StaticPage } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import type { Crumb } from '@/lib/schema'

/** Breadcrumb trail for a static page, in the page's language. */
export function crumbsFor(locale: Locale, page: StaticPage): Crumb[] {
  const t = ui(locale).crumbs
  const label: Record<StaticPage, string> = {
    home: t.home,
    services: t.services,
    how: t.how,
    why: t.why,
    serviceAreas: t.areas,
    faq: t.faq,
    quote: t.quote,
    contact: t.contact,
    privacy: t.privacy,
  }
  const home = { name: t.home, path: pagePath(locale, 'home') }
  return page === 'home' ? [home] : [home, { name: label[page], path: pagePath(locale, page) }]
}

export function serviceCrumbs(locale: Locale, name: string, slug: string): Crumb[] {
  const t = ui(locale).crumbs
  return [
    { name: t.home, path: pagePath(locale, 'home') },
    { name: t.services, path: pagePath(locale, 'services') },
    { name, path: servicePath(locale, slug) },
  ]
}

export function areaCrumbs(locale: Locale, name: string, slug: string): Crumb[] {
  const t = ui(locale).crumbs
  return [
    { name: t.home, path: pagePath(locale, 'home') },
    { name: t.areas, path: pagePath(locale, 'serviceAreas') },
    { name: `${name}, ${config.primaryState}`, path: areaPath(locale, slug) },
  ]
}

/** The English slug (the key everywhere) for a slug as it appears in this language's URL. */
export function englishServiceSlug(locale: Locale, slug: string): string | undefined {
  if (locale === 'en') return config.services.find((s) => s.slug === slug)?.slug
  return Object.entries(SERVICE_SLUG_ES).find(([, es]) => es === slug)?.[0]
}

/** Slugs for generateStaticParams, as they appear in this language's URL. */
export function serviceParams(locale: Locale): { slug: string }[] {
  return config.services.map((s) => ({ slug: locale === 'es' ? (SERVICE_SLUG_ES[s.slug] ?? s.slug) : s.slug }))
}

export function localizedService(locale: Locale, englishSlug: string) {
  return localizedConfig(locale).services.find((s) => s.slug === englishSlug)
}
