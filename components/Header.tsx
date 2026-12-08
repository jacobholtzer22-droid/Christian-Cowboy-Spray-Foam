import Link from 'next/link'
import { config } from '@/lib/config'
import { areaPath, pagePath, servicePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import { navItems, quoteCta } from '@/lib/navigation'
import { btnPrimary } from '@/lib/ui'
import BrandMark from './BrandMark'
import LangSwitch from './LangSwitch'
import MobileMenu from './MobileMenu'
import Nav from './Nav'
import type { NavEntry } from './nav-types'
import { PhoneIcon } from './icons'
import Phone from './Phone'

/**
 * Sticky header. It sits outside every dark band, so it keeps the light ground
 * the whole way down the page and never changes color under the hero. The
 * background stays fully opaque: a transparent bar would put dark nav text over
 * a photograph as soon as it crossed one.
 *
 * The brand is theme.logo when one is set and the wordmark otherwise (see
 * BrandMark). Nothing about the business is typed into this file.
 */
export default function Header({ locale }: { locale: Locale }) {
  const t = ui(locale)
  const c = localizedConfig(locale)
  const quote = quoteCta(locale)
  const entries: NavEntry[] = navItems(locale).map((item) => {
    if (item.href === pagePath(locale, 'services')) {
      return {
        ...item,
        children: c.services.map((s) => ({ href: servicePath(locale, s.slug), label: s.name })),
        allLabel: t.seeAll,
      }
    }
    if (item.href === pagePath(locale, 'serviceAreas')) {
      return {
        ...item,
        children: config.serviceAreas.map((a) => ({ href: areaPath(locale, a.slug), label: a.name })),
        allLabel: t.seeAll,
      }
    }
    return item
  })

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="relative mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <BrandMark locale={locale} size="header" />
        <Nav items={entries} label={locale === 'es' ? 'Principal' : 'Main'} />
        <div className="hidden items-center gap-4 xl:flex">
          <LangSwitch locale={locale} />
          <span className="flex items-center gap-2 text-step--1">
            <PhoneIcon className="h-4 w-4 text-accent-ink" />
            <Phone className="text-ink" />
          </span>
          <Link href={quote.href} className={`${btnPrimary} press whitespace-nowrap px-5 py-2.5 text-step--1`}>
            {quote.label}
          </Link>
        </div>
        <MobileMenu items={entries} locale={locale} quote={quote} />
      </div>
    </header>
  )
}
