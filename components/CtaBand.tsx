import Link from 'next/link'
import { type Locale } from '@/lib/i18n/locale'
import { quoteCta } from '@/lib/navigation'
import { btnPrimary } from '@/lib/ui'
import { darkVars } from '@/lib/theme-vars'
import { BrandImage } from './BrandMark'
import Phone from './Phone'

/**
 * Closing call-to-action band, on the dark palette, carrying the brand mark
 * (logo when configured, wordmark otherwise). Copy is claim-free.
 */
export default function CtaBand({ heading, locale = 'en' }: { heading: string; locale?: Locale }) {
  const cta = quoteCta(locale)
  return (
    <section style={darkVars} className="relative bg-bg text-ink-soft">
      <div aria-hidden="true" className="strip-spectrum absolute inset-x-0 top-0" />
      <div data-reveal className="mx-auto flex max-w-page flex-col items-start justify-between gap-8 px-4 py-16 md:flex-row md:items-center md:py-20 lg:px-8">
        <div>
          <BrandImage size="compact" className="mb-4" />
          <h2 className="font-heading text-section font-bold text-ink">{heading}</h2>
          <p className="mt-3 max-w-measure text-step-1 text-ink-soft">
            {locale === 'es' ? (
              <>
                Llame al <Phone className="text-ink" /> o envíe el formulario para pedir una cotización.
              </>
            ) : (
              <>
                Call <Phone className="text-ink" /> or send the form to request a quote.
              </>
            )}
          </p>
        </div>
        <Link href={cta.href} className={`${btnPrimary} group px-7 py-4 text-step-1`}>
          {cta.label}
          <span aria-hidden="true" className="nudge-arrow ml-2">
            &rarr;
          </span>
        </Link>
      </div>
    </section>
  )
}
