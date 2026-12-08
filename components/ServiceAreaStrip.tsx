import { config } from '@/lib/config'
import type { Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { eyebrowClass } from './Eyebrow'
import Section, { type SectionTone } from './Section'

/** The real city list in crawlable text. The eyebrow is the section's <h2>. */
export default function ServiceAreaStrip({ tone = 'base', locale = 'en' }: { tone?: SectionTone; locale?: Locale } = {}) {
  const eyebrow = localizedConfig(locale).home.serviceAreas.eyebrow
  if (config.serviceAreas.length === 0) return null
  return (
    <Section
      tone={tone}
      tight
      labelledBy={eyebrow ? 'service-areas-heading' : undefined}
      label={eyebrow ? undefined : locale === 'es' ? 'Zonas de servicio' : 'Service areas'}
    >
      {eyebrow && (
        <h2 id="service-areas-heading" className={`text-center ${eyebrowClass}`}>
          {eyebrow}
        </h2>
      )}
      <ul data-reveal className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-10">
        {config.serviceAreas.map((area, i) => (
          <li
            key={area.slug}
            className="flex items-center gap-6 font-heading text-step-2 font-semibold uppercase text-ink md:gap-10"
          >
            {i > 0 && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />}
            {area.name}
          </li>
        ))}
      </ul>
    </Section>
  )
}
