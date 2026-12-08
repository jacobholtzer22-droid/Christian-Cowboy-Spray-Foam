'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { counterpart, type Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import { focusRing } from '@/lib/ui'

/**
 * The Español / English switch. It reads the current path and links to the
 * matching page in the other language (counterpart() knows the translated
 * slugs), so the visitor stays on the same page. A real link, so it works
 * without JavaScript at the URL it was rendered with and can be opened in a new tab.
 */
export default function LangSwitch({
  locale,
  className = '',
  onNavigate,
}: {
  locale: Locale
  className?: string
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const target = counterpart(pathname)
  const t = ui(locale).languageSwitch
  return (
    <Link
      href={target.path}
      hrefLang={target.locale}
      lang={target.locale}
      aria-label={t.aria}
      onClick={onNavigate}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-4 text-step--1 font-semibold text-ink transition-colors hover:border-muted hover:bg-surface-raised ${focusRing} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent-ink" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
      </svg>
      {t.label}
    </Link>
  )
}
