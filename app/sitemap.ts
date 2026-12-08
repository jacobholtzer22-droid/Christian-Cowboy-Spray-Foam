import type { MetadataRoute } from 'next'
import { config } from '@/lib/config'
import { counterpart, LOCALES } from '@/lib/i18n/locale'
import { routesFor } from '@/lib/routes'

export const dynamic = 'force-static'

/**
 * Both language sets, each entry carrying its hreflang pair. The Spanish
 * routes come from the same route table as the English ones, so a route can
 * only be listed if it is built.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const url = (p: string) => new URL(p, config.domain).toString()
  return LOCALES.flatMap((locale) =>
    routesFor(locale).map((route) => {
      const other = counterpart(route)
      const en = locale === 'en' ? route : other.path
      const es = locale === 'es' ? route : other.path
      const isHome = route === '/' || route === '/es'
      return {
        url: url(route),
        lastModified: now,
        changeFrequency: isHome ? ('weekly' as const) : ('monthly' as const),
        priority: isHome ? 1 : route.includes('/services/') || route.includes('/servicios/') ? 0.8 : 0.6,
        alternates: { languages: { en: url(en), es: url(es), 'x-default': url(en) } },
      }
    }),
  )
}
