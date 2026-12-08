'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { config } from '@/lib/config'
import { localeOfPath, pagePath } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import { quoteCta } from '@/lib/navigation'
import { btnOutlineSquare, btnPrimarySquare } from '@/lib/ui'
import theme from '@/theme'
import { BrandImage } from './BrandMark'

/**
 * Sticky call and quote bar under 1280px. Hidden on the contact page in either
 * language, where the form is the call to action. The body carries matching
 * bottom padding so the footer is never covered.
 *
 * A logo slot sits at the left when theme.logo is set. With no logo it is left
 * out entirely: a wordmark would crowd two buttons on a 390px screen.
 */
export default function MobileCallBar() {
  const pathname = usePathname()
  const locale = localeOfPath(pathname)
  const contact = pagePath(locale, 'contact')
  if (pathname === contact || pathname === `${contact}/`) return null
  const t = ui(locale)
  const quote = quoteCta(locale)
  const hasLogo = Boolean(theme.logo)
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid gap-3 border-t border-line bg-bg p-3 xl:hidden ${hasLogo ? 'grid-cols-[auto_auto_1fr] items-center' : 'grid-cols-[auto_1fr]'}`}
    >
      {hasLogo && <BrandImage size="compact" />}
      <a
        href={`tel:${config.phone}`}
        aria-label={t.callAria(config.displayName, config.phoneDisplay)}
        className={`${btnOutlineSquare} press min-h-[3rem] px-5`}
      >
        {t.call}
      </a>
      <Link href={quote.href} className={`${btnPrimarySquare} press min-h-[3rem]`}>
        {quote.label}
      </Link>
    </div>
  )
}
