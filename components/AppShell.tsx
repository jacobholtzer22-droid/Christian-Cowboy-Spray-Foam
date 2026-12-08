import type { ReactNode } from 'react'
import type { Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import Footer from './Footer'
import GoogleTag from './GoogleTagLoader'
import Header from './Header'
import MobileCallBar from './MobileCallBar'
import RevealRoot from './RevealRoot'

/**
 * Everything inside <body>, shared by the English and Spanish root layouts. The
 * two layouts exist only because a static export needs one <html lang> per
 * language; the page is the same. Tracking (the Google tag and its form and call
 * conversions) is mounted here, so Spanish pages carry exactly what English ones do.
 */
export default function AppShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-site focus:bg-surface focus:px-3 focus:py-2 focus:text-ink"
      >
        {ui(locale).skip}
      </a>
      <Header locale={locale} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
      <MobileCallBar />
      <GoogleTag />
      <RevealRoot />
    </>
  )
}
