import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import Panel from '@/components/Panel'
import PromoBand from '@/components/PromoBand'
import ServiceGrid from '@/components/ServiceGrid'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pageH1, pageIntro } from '@/lib/headings'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import { breadcrumbList } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { crumbsFor } from './shared'

const CONTENT = 'services.mdx'

export function servicesMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({ kind: 'services', locale, path: pagePath(locale, 'services'), description: fm.description, image: fm.image })
    .metadata
}

export default async function ServicesIndexView({ locale }: { locale: Locale }) {
  const { content } = await loadContent(CONTENT, {}, locale)
  return (
    <>
      <JsonLd data={breadcrumbList(crumbsFor(locale, 'services'))} />
      <PageHeader display={localizedConfig(locale).pages.services} title={pageH1.services(locale)} intro={pageIntro(locale)} />
      <Panel>
        <article>{content}</article>
      </Panel>
      <ServiceGrid heading={ui(locale).whatWeInstall} locale={locale} />
      <PromoBand locale={locale} />
    </>
  )
}
