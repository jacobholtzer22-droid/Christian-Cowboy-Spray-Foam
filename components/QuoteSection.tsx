import type { Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import ContactForm from './ContactForm'
import ContactFormEs from './ContactFormEs'
import Highlight from './Highlight'
import Section, { type SectionTone } from './Section'

/** Homepage estimate form: the sealed English form, or its Spanish twin on /es. */
export default function QuoteSection({ tone = 'base', locale = 'en' }: { tone?: SectionTone; locale?: Locale } = {}) {
  const copy = localizedConfig(locale).home.quote
  return (
    <Section tone={tone} id="quote" labelledBy="quote-heading" className="scroll-mt-24">
      <div data-reveal className="mx-auto max-w-3xl">
        <h2 id="quote-heading" className="text-center font-heading text-section font-bold text-ink">
          <Highlight text={copy.heading.text} highlight={copy.heading.highlight} className="text-accent-ink" />
        </h2>
        {copy.subheading && (
          <p className="mx-auto mt-4 max-w-measure text-center text-step-1 text-ink-soft">{copy.subheading}</p>
        )}
        <div className="mt-10">
          {locale === 'es' ? <ContactFormEs /> : <ContactForm />}
        </div>
        {copy.note && <p className="mt-6 text-center text-step--1 text-muted">{copy.note}</p>}
      </div>
    </Section>
  )
}
