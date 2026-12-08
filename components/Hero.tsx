import Link from 'next/link'
import type { CSSProperties } from 'react'
import { config } from '@/lib/config'
import { pageH1, pageIntro } from '@/lib/headings'
import { type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import {
  HERO_EYEBROW_OPACITY,
  HERO_TAGLINE_OPACITY,
  heroScrimCss,
  heroSideScrimCss,
} from '@/lib/hero-scrim'
import { quoteCta } from '@/lib/navigation'
import { darkVars } from '@/lib/theme-vars'
import { btnOutline, btnPrimary } from '@/lib/ui'
import theme from '@/theme'
import { BrandImage } from './BrandMark'
import Highlight from './Highlight'
import { PhoneIcon, TrustIcon } from './icons'
import Img from './Img'

const step = (i: number): CSSProperties => ({ ['--i' as string]: i }) as CSSProperties

/**
 * Homepage hero. The brand line keeps the display treatment as a styled <p>;
 * the page's single <h1> is the service-plus-city line directly under it.
 * Overlays are divs, never images.
 *
 * The hero sits on a photograph, so it keeps the dark palette on a light page:
 * darkVars redefines every token for this subtree. Both overlay layers come
 * from lib/hero-scrim.ts, which is also what verify check 19 measures.
 *
 * The entrance is a CSS keyframe stagger (transform and opacity only) and the
 * photo settles from a slight zoom. Reduced motion shows the final state.
 */
export default function Hero({ locale }: { locale: Locale }) {
  const t = ui(locale)
  const copy = localizedConfig(locale).home.hero
  const hero = config.images.hero
  const quote = quoteCta(locale)

  return (
    <section
      style={darkVars}
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-bg text-ink-soft"
    >
      {hero && (
        <div className="hero-photo absolute inset-0 -z-20">
          <Img name={hero} locale={locale} priority sizes="100vw" className="h-full w-full object-cover" />
        </div>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: heroScrimCss() }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: heroSideScrimCss() }} />

      <div className="mx-auto w-full max-w-page px-4 pb-16 pt-24 lg:px-8 lg:pb-24 lg:pt-32">
        <div className="hero-in max-w-3xl">
          {/* Logo slot: only when a real logo file is configured. */}
          {theme.logo && (
            <div style={step(0)} className="mb-6">
              <BrandImage size="hero" />
            </div>
          )}
          <p style={step(1)} className="font-heading text-display font-bold text-ink">
            <Highlight text={copy.brandLine.text} highlight={copy.brandLine.highlight} />
          </p>
          <h1 style={step(2)} className="mt-6 font-body text-step-1 font-semibold text-ink md:text-step-2">
            {pageH1.home(locale)}
          </h1>
          <p style={{ ...step(3), opacity: HERO_TAGLINE_OPACITY }} className="mt-4 max-w-measure text-step-1 text-ink-soft">
            {pageIntro(locale)}
            {copy.lead && ` ${copy.lead}`}
          </p>

          <div style={step(4)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href={quote.href} className={`${btnPrimary} group px-8 py-4 text-step-1`}>
              {quote.label}
              <span aria-hidden="true" className="nudge-arrow ml-2">
                &rarr;
              </span>
            </Link>
            <a href={`tel:${config.phone}`} className={`${btnOutline} px-8 py-4 text-step-1`}>
              <PhoneIcon className="h-5 w-5 text-accent-ink" />
              {config.phoneDisplay}
            </a>
          </div>

          {copy.trust.length > 0 && (
            <ul
              style={{ ...step(5), opacity: HERO_EYEBROW_OPACITY }}
              aria-label={t.atAGlance}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-step--1 font-medium text-ink"
            >
              {copy.trust.map((item) => (
                <li key={item.text} className="flex items-center gap-2">
                  <TrustIcon name={item.icon} className="h-4 w-4 text-accent-ink" />
                  {item.href ? (
                    <Link href={item.href} className="underline-offset-4 hover:underline">
                      {item.text}
                    </Link>
                  ) : (
                    item.text
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
