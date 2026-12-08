import { pagePath, type Locale } from './i18n/locale'
import { ui } from './i18n/strings'

export interface NavItem {
  href: string
  label: string
}

/**
 * Primary navigation. Home is first and explicit; the brand also links home,
 * but a brand mark is a convention rather than a label. Services and Service
 * Areas carry a dropdown (see components/Nav.tsx).
 */
export function navItems(locale: Locale): NavItem[] {
  const t = ui(locale).nav
  return [
    { href: pagePath(locale, 'home'), label: t.home },
    { href: pagePath(locale, 'services'), label: t.services },
    { href: pagePath(locale, 'how'), label: t.how },
    { href: pagePath(locale, 'why'), label: t.why },
    { href: pagePath(locale, 'serviceAreas'), label: t.areas },
    { href: pagePath(locale, 'faq'), label: t.faq },
  ]
}

/** Footer quick links: the primary pages plus the contact page. */
export function footerLinks(locale: Locale): NavItem[] {
  const t = ui(locale)
  return [
    { href: pagePath(locale, 'how'), label: t.nav.how },
    { href: pagePath(locale, 'why'), label: t.nav.why },
    { href: pagePath(locale, 'faq'), label: t.nav.faq },
    { href: pagePath(locale, 'services'), label: t.nav.services },
    { href: pagePath(locale, 'quote'), label: t.quickLinksQuote },
    { href: pagePath(locale, 'contact'), label: t.footer.contact },
  ]
}

/** Every estimate button on the site. */
export function quoteCta(locale: Locale): NavItem {
  return { href: pagePath(locale, 'quote'), label: ui(locale).quoteCta }
}

/** The promo band's button, which points at the same page with the offer's words. */
export function offerCta(locale: Locale): NavItem {
  return { href: pagePath(locale, 'quote'), label: ui(locale).offerCta }
}
