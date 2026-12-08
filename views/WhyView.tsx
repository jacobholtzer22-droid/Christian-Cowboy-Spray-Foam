import type { Metadata } from 'next'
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

const CONTENT = 'why-cowboy-spray-foam.mdx'

export function whyMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({ kind: 'why', locale, path: pagePath(locale, 'why'), description: fm.description, image: fm.image }).metadata
}

export default async function WhyView({ locale }: { locale: Locale }) {
  const { content } = await loadContent(CONTENT, {}, locale)
  return (
    <>
      <JsonLd data={breadcrumbList(crumbsFor(locale, 'why'))} />
      <PageHeader display={localizedConfig(locale).pages.why} title={pageH1.why(locale)} intro={pageIntro(locale)} />
      <Panel>
        <article>{content}</article>
      </Panel>
      <PromoBand locale={locale} />
    </>
  )
}
