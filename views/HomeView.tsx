import type { Metadata } from 'next'
import { BrandDivider } from '@/components/BrandMark'
import ComparisonSection from '@/components/ComparisonSection'
import FeatureCards from '@/components/FeatureCards'
import Hero from '@/components/Hero'
import JsonLd from '@/components/JsonLd'
import Panel from '@/components/Panel'
import ProcessSteps from '@/components/ProcessSteps'
import PromoBand from '@/components/PromoBand'
import QuoteSection from '@/components/QuoteSection'
import ServiceAreaStrip from '@/components/ServiceAreaStrip'
import ServiceBento from '@/components/ServiceBento'
import TrustStrip from '@/components/TrustStrip'
import WorkGallery from '@/components/WorkGallery'
import { config } from '@/lib/config'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import { faqPage, localBusiness, organization, website } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const CONTENT = 'home.mdx'

export function homeMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({ kind: 'home', locale, path: pagePath(locale, 'home'), description: fm.description, image: fm.image })
    .metadata
}

/**
 * Section order: hero, trust strip, services, the insulation comparison, the
 * offer, areas, benefits, the work gallery, the steps, the prose panel, the
 * form. Grounds alternate base / alt for rhythm, and a quiet divider carrying
 * the brand (logo when there is one) separates the larger movements.
 */
export default async function HomeView({ locale }: { locale: Locale }) {
  const { content } = await loadContent(CONTENT, {}, locale)
  const c = localizedConfig(locale)
  return (
    <>
      <JsonLd data={localBusiness(config.serviceAreas, locale)} />
      <JsonLd data={organization()} />
      <JsonLd data={website(locale)} />
      <JsonLd data={faqPage(c.faqs, locale)} />

      <Hero locale={locale} />
      <TrustStrip locale={locale} />
      <ServiceBento locale={locale} tone="base" />
      <ComparisonSection locale={locale} />
      <PromoBand tone="alt" locale={locale} />
      <ServiceAreaStrip tone="base" locale={locale} />
      <FeatureCards tone="alt" locale={locale} />
      <WorkGallery tone="base" locale={locale} intro={ui(locale).workIntro} />
      <ProcessSteps tone="alt" locale={locale} />
      <Panel>
        <article>{content}</article>
      </Panel>
      <BrandDivider className="mb-4" />
      <QuoteSection tone="base" locale={locale} />
    </>
  )
}
