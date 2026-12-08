import type { Metadata } from 'next'
import { StepIcon } from '@/components/icons'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import Panel from '@/components/Panel'
import PromoBand from '@/components/PromoBand'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pageH1, pageIntro } from '@/lib/headings'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { breadcrumbList } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { crumbsFor } from './shared'

const CONTENT = 'how-it-works.mdx'

export function howMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({ kind: 'how', locale, path: pagePath(locale, 'how'), description: fm.description, image: fm.image }).metadata
}

export default async function HowView({ locale }: { locale: Locale }) {
  const { content } = await loadContent(CONTENT, {}, locale)
  const c = localizedConfig(locale)
  const steps = c.processSteps
  return (
    <>
      <JsonLd data={breadcrumbList(crumbsFor(locale, 'how'))} />
      <PageHeader display={c.pages.howItWorks} title={pageH1.how(locale)} intro={pageIntro(locale)} />
      <Panel>
        <article>{content}</article>
        {steps.length > 0 && (
          <ol className="mt-12 space-y-10">
            {steps.map((step) => (
              <li key={step.title} data-reveal className="flex gap-6">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-accent-ink"
                >
                  <StepIcon name={step.icon} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-heading text-step-2 font-bold text-ink">{step.title}</h2>
                  <p className="mt-2 text-ink-soft">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Panel>
      <PromoBand locale={locale} />
    </>
  )
}
