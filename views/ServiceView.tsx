import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FaqAccordion from '@/components/FaqAccordion'
import Img from '@/components/Img'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import PromoBand from '@/components/PromoBand'
import ServiceGrid from '@/components/ServiceGrid'
import { loadContent, readFrontmatter } from '@/lib/content'
import { pageH1, pageIntro } from '@/lib/headings'
import { servicePath, type Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import { breadcrumbList, faqPage, service as serviceSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { englishServiceSlug, localizedService, serviceCrumbs } from './shared'

export function serviceMeta(locale: Locale, urlSlug: string): Metadata {
  const slug = englishServiceSlug(locale, urlSlug)
  const service = slug ? localizedService(locale, slug) : undefined
  if (!slug || !service) return {}
  const fm = readFrontmatter(`services/${slug}.mdx`, locale)
  return buildMetadata({
    kind: 'service',
    locale,
    service,
    path: servicePath(locale, slug),
    description: fm.description,
    image: fm.image ?? service.image,
  }).metadata
}

export default async function ServiceView({ locale, urlSlug }: { locale: Locale; urlSlug: string }) {
  const slug = englishServiceSlug(locale, urlSlug)
  const service = slug ? localizedService(locale, slug) : undefined
  if (!slug || !service) notFound()
  const t = ui(locale)
  const { content } = await loadContent(`services/${slug}.mdx`, { service }, locale)
  const crumbs = serviceCrumbs(locale, service.name, slug)

  return (
    <>
      <JsonLd data={serviceSchema(service, locale)} />
      <JsonLd data={faqPage(service.faqs, locale)} />
      <JsonLd data={breadcrumbList(crumbs)} />

      <PageHeader
        display={{ text: service.name, highlight: null }}
        title={pageH1.service(service, locale)}
        intro={pageIntro(locale)}
      />

      <div className="mx-auto grid max-w-page gap-10 px-4 pb-16 lg:grid-cols-3 lg:px-8">
        <article className="lg:col-span-2">{content}</article>
        <aside className="space-y-6">
          {service.image && (
            <div data-reveal className="zoom-img max-w-sm overflow-hidden rounded-card lg:max-w-none">
              <Img
                name={service.image}
                locale={locale}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 24rem, 100vw"
                className="h-auto w-full"
              />
            </div>
          )}
          {service.priceNote && (
            <div className="rounded-card border border-line bg-surface p-6">
              <p className="text-step--1 font-semibold uppercase tracking-wide text-muted">{t.pricing}</p>
              <p className="mt-2 text-ink-soft">{t.pricingIs(service.priceNote)}</p>
            </div>
          )}
        </aside>
      </div>

      <PromoBand locale={locale} />
      <FaqAccordion faqs={service.faqs} heading={t.questionsFor(service.name)} />
      <ServiceGrid heading={t.otherServices} exclude={slug} locale={locale} />
    </>
  )
}
