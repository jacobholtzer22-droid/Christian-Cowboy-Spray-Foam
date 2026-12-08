import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import Panel from '@/components/Panel'
import PromoBand from '@/components/PromoBand'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pageH1, pageIntro } from '@/lib/headings'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { breadcrumbList, faqPage } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { crumbsFor } from './shared'

const CONTENT = 'faq.mdx'

export function faqMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({ kind: 'faq', locale, path: pagePath(locale, 'faq'), description: fm.description, image: fm.image }).metadata
}

export default async function FaqView({ locale }: { locale: Locale }) {
  const { content } = await loadContent(CONTENT, {}, locale)
  const c = localizedConfig(locale)
  const faqs = [...c.faqs, ...c.services.flatMap((s) => s.faqs)]
  return (
    <>
      <JsonLd data={faqPage(faqs, locale)} />
      <JsonLd data={breadcrumbList(crumbsFor(locale, 'faq'))} />
      <PageHeader display={c.pages.faq} title={pageH1.faq(locale)} intro={pageIntro(locale)} />
      <Panel>
        <article>{content}</article>
      </Panel>
      <FaqAccordion faqs={faqs} heading={null} />
      <PromoBand locale={locale} />
    </>
  )
}
