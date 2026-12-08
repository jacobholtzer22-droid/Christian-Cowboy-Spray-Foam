import type { Metadata } from 'next'
import ContactDetails from '@/components/ContactDetails'
import ContactForm from '@/components/ContactForm'
import ContactFormEs from '@/components/ContactFormEs'
import CoverageList from '@/components/CoverageList'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import PromoBand from '@/components/PromoBand'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pageH1, pageIntro } from '@/lib/headings'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { breadcrumbList } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { crumbsFor } from './shared'

type Kind = 'quote' | 'contact'
const FILE: Record<Kind, string> = { quote: 'quote.mdx', contact: 'contact.mdx' }

export function leadMeta(kind: Kind, locale: Locale): Metadata {
  const fm = readFrontmatter(FILE[kind], locale)
  return buildMetadata({ kind, locale, path: pagePath(locale, kind), description: fm.description, image: fm.image }).metadata
}

/**
 * The quote page and the contact page are the same layout: prose, the form and
 * the details. The form is the sealed English one at the English URLs and its
 * Spanish twin (same endpoint, same fields, same tracking) on /es.
 */
export default async function LeadView({ kind, locale }: { kind: Kind; locale: Locale }) {
  const { content } = await loadContent(FILE[kind], {}, locale)
  const c = localizedConfig(locale)
  return (
    <>
      <JsonLd data={breadcrumbList(crumbsFor(locale, kind))} />
      <PageHeader display={c.pages[kind]} title={pageH1[kind](locale)} intro={pageIntro(locale)} />
      <PromoBand locale={locale} showCta={kind !== 'quote'} />
      <div className="mx-auto grid max-w-page gap-10 px-4 pb-16 pt-16 md:pb-24 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <article className="mb-8">{content}</article>
          {locale === 'es' ? <ContactFormEs /> : <ContactForm />}
        </div>
        <aside>
          <ContactDetails locale={locale} />
        </aside>
      </div>
      {kind === 'contact' && <CoverageList locale={locale} />}
    </>
  )
}
