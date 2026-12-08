import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AreaList from '@/components/AreaList'
import CoverageList from '@/components/CoverageList'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import Panel from '@/components/Panel'
import PromoBand from '@/components/PromoBand'
import ServiceGrid from '@/components/ServiceGrid'
import { getArea } from '@/lib/config'
import { loadContent, readFrontmatter } from '@/lib/content'
import { areaIntro, pageH1 } from '@/lib/headings'
import { areaPath, type Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import { breadcrumbList, localBusiness } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { areaCrumbs } from './shared'

/**
 * One page per service area, listing every service, with content specific to
 * that area. Deliberately NOT a service-by-area matrix: six services times
 * nine towns is a doorway-page pattern that gets sites demoted.
 */
export function areaMeta(locale: Locale, slug: string): Metadata {
  const area = getArea(slug)
  if (!area) return {}
  const fm = readFrontmatter(`areas/${area.slug}.mdx`, locale)
  return buildMetadata({
    kind: 'area',
    locale,
    area,
    path: areaPath(locale, area.slug),
    description: fm.description,
    image: fm.image,
  }).metadata
}

export default async function AreaView({ locale, slug }: { locale: Locale; slug: string }) {
  const area = getArea(slug)
  if (!area) notFound()
  const t = ui(locale)
  const { content } = await loadContent(`areas/${area.slug}.mdx`, { area }, locale)
  const crumbs = areaCrumbs(locale, area.name, area.slug)

  return (
    <>
      <JsonLd data={localBusiness([area], locale)} />
      <JsonLd data={breadcrumbList(crumbs)} />

      <PageHeader
        display={{ text: area.name, highlight: null }}
        title={pageH1.area(area, locale)}
        intro={areaIntro(area, locale)}
      />
      <Panel>
        <article>{content}</article>
      </Panel>
      <PromoBand locale={locale} />
      <ServiceGrid heading={t.servicesIn(area.name)} locale={locale} />
      <AreaList heading={t.nearbyAreas} exclude={area.slug} locale={locale} />
      <CoverageList locale={locale} />
    </>
  )
}
