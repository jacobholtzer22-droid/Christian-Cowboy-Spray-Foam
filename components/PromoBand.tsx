import Link from 'next/link'
import { type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { offerCta } from '@/lib/navigation'
import { btnPrimary } from '@/lib/ui'
import Section, { type SectionTone } from './Section'

/**
 * The standing offer. Renders nothing when config.offer is null, so a client
 * with no offer has no empty band. No icons, no gradient: a heading, a
 * paragraph, optional fine print, and one button.
 */
export default function PromoBand({
  tone = 'alt',
  showCta = true,
  locale = 'en',
}: { tone?: SectionTone; showCta?: boolean; locale?: Locale } = {}) {
  const offer = localizedConfig(locale).offer
  if (!offer) return null
  const cta = offerCta(locale)
  return (
    <Section tone={tone} tight labelledBy="offer-heading">
      <div data-reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 id="offer-heading" className="font-heading text-section font-bold text-ink">
            {offer.headline}
          </h2>
          <p className="mt-3 max-w-measure text-step-1 text-ink-soft">{offer.detail}</p>
          {offer.finePrint && <p className="mt-2 max-w-measure text-step--1 text-muted">{offer.finePrint}</p>}
        </div>
        {/* showCta={false} on the page the button points at, so the band never
            offers a link to the page the visitor is already reading. */}
        {showCta && (
          <Link href={cta.href} className={`${btnPrimary} group shrink-0 px-6 py-3.5`}>
            {cta.label}
            <span aria-hidden="true" className="nudge-arrow ml-2">
              &rarr;
            </span>
          </Link>
        )}
      </div>
    </Section>
  )
}
