import Link from 'next/link'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import { StepIcon } from './icons'
import Section, { type SectionTone } from './Section'

/**
 * Homepage How It Works: the numbered steps from config.processSteps, the same
 * copy as /how-it-works, each with an icon.
 */
export default function ProcessSteps({ tone = 'base', locale = 'en' }: { tone?: SectionTone; locale?: Locale } = {}) {
  const c = localizedConfig(locale)
  const heading = c.home.process.heading
  const steps = c.processSteps
  if (!heading && steps.length === 0) return null
  return (
    <Section
      tone={tone}
      labelledBy={heading ? 'process-heading' : undefined}
      label={heading ? undefined : locale === 'es' ? 'Cómo funciona' : 'How it works'}
    >
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        {heading && (
          <h2 id="process-heading" className="font-heading text-section font-bold text-ink">
            {heading}
          </h2>
        )}
        <Link
          href={pagePath(locale, 'how')}
          className="text-step-0 font-semibold text-accent-ink underline-offset-4 hover:underline"
        >
          {ui(locale).processLink} <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
      <div data-reveal className="relative mt-12">
      <div aria-hidden="true" className="draw-line absolute inset-x-8 top-[2.75rem] hidden h-px bg-accent/40 lg:block" />
      <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="lift relative rounded-card border border-line bg-surface p-6">
            <div className="flex items-center justify-between">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-site border border-line text-accent-ink"
              >
                <StepIcon name={step.icon} />
              </span>
              <span aria-hidden="true" className="font-heading text-step-2 font-bold text-muted">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-5 font-heading text-step-1 font-bold text-ink">{step.title}</h3>
            <p className="mt-2 text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
      </div>
    </Section>
  )
}
