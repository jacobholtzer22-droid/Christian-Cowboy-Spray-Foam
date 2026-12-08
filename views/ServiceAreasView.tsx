import type { Metadata } from 'next'
import AreaList from '@/components/AreaList'
import CoverageList from '@/components/CoverageList'
import { MapPinIcon } from '@/components/icons'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import Panel from '@/components/Panel'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pageH1, pageIntro } from '@/lib/headings'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { breadcrumbList } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { crumbsFor } from './shared'

const CONTENT = 'service-areas.mdx'

export function serviceAreasMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({
    kind: 'service-areas',
    locale,
    path: pagePath(locale, 'serviceAreas'),
    description: fm.description,
    image: fm.image,
  }).metadata
}

export default async function ServiceAreasView({ locale }: { locale: Locale }) {
  const { content } = await loadContent(CONTENT, {}, locale)
  return (
    <>
      <JsonLd data={breadcrumbList(crumbsFor(locale, 'serviceAreas'))} />
      <PageHeader display={localizedConfig(locale).pages.serviceAreas} title={pageH1.serviceAreas(locale)} intro={pageIntro(locale)} />
      <Panel className="text-center">
        <MapPinIcon className="mx-auto h-10 w-10 text-accent-ink" />
        <article className="mt-6 text-left">{content}</article>
        <div className="mt-8 text-left">
          <AreaList locale={locale} />
        </div>
      </Panel>
      <CoverageList locale={locale} />
    </>
  )
}
