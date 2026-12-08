import type { Metadata } from 'next'
import { config } from './config'
import type { Service, ServiceArea } from './config-schema'
import { counterpart, HTML_LANG, OG_LOCALE, type Locale } from './i18n/locale'
import { brandOgImage } from './brand'
import { getImage, hasImage } from './images'

/**
 * Title template applied by the root layout. Every builder below already
 * includes the display name, so no suffix is appended, but the template is
 * still applied here so `renderedTitleLength` is the number a browser shows.
 */
export const TITLE_TEMPLATE = '%s'

export function renderTitle(raw: string): string {
  return TITLE_TEMPLATE.replace('%s', raw)
}

export { DESCRIPTION_MAX, DESCRIPTION_MIN, TITLE_MAX, TITLE_MIN } from '@/scripts/verify-limits'

export type PageKind =
  | 'home'
  | 'service'
  | 'area'
  | 'services'
  | 'how'
  | 'why'
  | 'service-areas'
  | 'faq'
  | 'quote'
  | 'contact'
  | 'privacy'
  | 'other'

export interface BuildMetadataArgs {
  kind: PageKind
  path: string
  /** Language of the page. Defaults to English. */
  locale?: Locale
  service?: Service
  area?: ServiceArea
  /** Overrides the derived title for kind 'other'. Ignored for home/service/area. */
  title?: string
  /** Page description, 140 to 160 characters. Falls back to a config-derived default. */
  description?: string
  /** Manifest filename for the og:image. Falls back to the hero. */
  image?: string | null
}

export function canonicalUrl(path: string): string {
  return new URL(path, config.domain).toString()
}

export function buildTitle(args: Pick<BuildMetadataArgs, 'kind' | 'service' | 'area' | 'title' | 'locale'>): string {
  const { displayName, primaryCity, primaryState } = config
  if (args.locale === 'es') return buildTitleEs(args)
  switch (args.kind) {
    case 'home':
      // categoryPhrase, not primaryService.name: the homepage is the whole
      // business, not its first product.
      return `${displayName} | ${config.categoryPhrase} in ${primaryCity}, ${primaryState}`
    case 'service':
      if (!args.service) throw new Error('buildTitle: kind "service" needs a service')
      return `${args.service.name} in ${primaryCity} | ${displayName}`
    case 'area':
      if (!args.area) throw new Error('buildTitle: kind "area" needs an area')
      // config.categoryPhrase, not primaryService.name: the first service is one
      // product ("Open Cell Spray Foam"), which is too narrow to label a whole
      // city page and pushes these titles past 60 characters (check 13).
      return `${config.categoryPhrase} in ${args.area.name}, ${primaryState} | ${displayName}`
    case 'services':
      // The display name already carries "Spray Foam", so the category phrase
      // is dropped here and on /faq to stay inside 60 characters (check 13).
      return `Insulation Services in ${primaryCity} | ${displayName}`
    case 'how':
      return `How ${config.categoryPhrase} Works | ${displayName}`
    case 'why':
      return `Why ${displayName} | ${config.categoryPhrase}`
    case 'service-areas':
      return `${config.categoryPhrase} Service Areas | ${displayName}`
    case 'faq':
      return `Insulation Questions and Answers | ${displayName}`
    case 'quote':
      return `Request a Free Estimate in ${primaryCity} | ${displayName}`
    case 'contact':
      return `Contact ${displayName} in ${primaryCity} | ${displayName}`
    case 'privacy':
      return `Privacy Policy and Data Use | ${displayName}`
    case 'other':
      if (!args.title) throw new Error('buildTitle: kind "other" needs a title')
      return `${args.title} | ${displayName}`
  }
}

function buildTitleEs(args: Pick<BuildMetadataArgs, 'kind' | 'service' | 'area' | 'title'>): string {
  const { displayName, primaryCity, primaryState } = config
  switch (args.kind) {
    case 'home':
      return `${displayName} | Aislamiento con Espuma en ${primaryCity}, ${primaryState}`
    case 'service':
      if (!args.service) throw new Error('buildTitle: kind "service" needs a service')
      return `${args.service.name} en ${primaryCity} | ${displayName}`
    case 'area':
      if (!args.area) throw new Error('buildTitle: kind "area" needs an area')
      return `Aislamiento en ${args.area.name}, ${primaryState} | ${displayName}`
    case 'services':
      return `Servicios de Aislamiento en ${primaryCity} | ${displayName}`
    case 'how':
      return `Cómo Funciona el Aislamiento | ${displayName}`
    case 'why':
      return `Por Qué ${displayName} | Aislamiento con Espuma`
    case 'service-areas':
      return `Zonas de Servicio de Aislamiento | ${displayName}`
    case 'faq':
      return `Preguntas sobre Aislamiento | ${displayName}`
    case 'quote':
      return `Cotización Gratis en ${primaryCity} | ${displayName}`
    case 'contact':
      return `Contacte a ${displayName} en ${primaryCity}`
    case 'privacy':
      return `Política de Privacidad | ${displayName}`
    case 'other':
      if (!args.title) throw new Error('buildTitle: kind "other" needs a title')
      return `${args.title} | ${displayName}`
  }
}

/**
 * Default descriptions built from config. Content files can override these in
 * frontmatter; verify.ts checks the rendered length either way.
 */
export function defaultDescription(args: Pick<BuildMetadataArgs, 'kind' | 'service' | 'area' | 'locale'>): string {
  if (args.locale === 'es') return defaultDescriptionEs(args)
  const { displayName, primaryCity, primaryState, primaryService, phoneDisplay } = config
  const services = config.services.map((s) => s.name.toLowerCase())
  const list = services.length > 1 ? `${services.slice(0, -1).join(', ')} and ${services.at(-1)}` : services[0]
  switch (args.kind) {
    case 'home':
      return `${displayName} provides ${list} for homes in ${primaryCity}, ${primaryState} and nearby towns. Call ${phoneDisplay} or request a free quote online.`
    case 'service':
      return `${args.service?.shortDescription ?? ''} Serving ${primaryCity}, ${primaryState}. Call ${displayName} at ${phoneDisplay} for a free quote.`
    case 'area':
      return `${displayName} offers ${list} in ${args.area?.name ?? primaryCity}, ${primaryState}. Local crew, clear quotes, and reliable scheduling. Call ${phoneDisplay} to get started.`
    case 'services':
      return `See every service ${displayName} offers in ${primaryCity}, ${primaryState}: ${list}. Each page explains what is included and answers common questions.`
    case 'how':
    case 'why':
    case 'service-areas':
    case 'faq':
    case 'quote':
      // Every one of these pages passes an explicit description from its MDX
      // frontmatter, which is what check 14 measures. This branch exists so the
      // switch stays exhaustive, and reads as the generic fallback.
      return `${displayName} provides ${list} for homes and commercial properties in ${primaryCity}, ${primaryState} and nearby towns. Call ${phoneDisplay} or request a free estimate.`
    case 'contact':
      return `Contact ${displayName} for ${primaryService.name.toLowerCase()} and more in ${primaryCity}, ${primaryState}. Call ${phoneDisplay} or send a message to request a free quote.`
    case 'privacy':
      return `How ${displayName} handles the information you share through this website, including contact form details, text message consent, and how to reach us.`
    case 'other':
      return `${displayName} serves ${primaryCity}, ${primaryState} and the surrounding area. Call ${phoneDisplay} or send a message through the contact form to request a free quote.`
  }
}

function defaultDescriptionEs(args: Pick<BuildMetadataArgs, 'kind' | 'service' | 'area'>): string {
  const { displayName, primaryCity, primaryState, phoneDisplay } = config
  switch (args.kind) {
    case 'service':
      return `${args.service?.shortDescription ?? ''} Servimos ${primaryCity}, ${primaryState}. Llame a ${displayName} al ${phoneDisplay} para una cotización gratis.`
    case 'area':
      return `${displayName} ofrece aislamiento con espuma en ${args.area?.name ?? primaryCity}, ${primaryState}. Equipo local, precios claros y citas puntuales. Llame al ${phoneDisplay}.`
    default:
      // Every page that reaches this passes its own description from MDX frontmatter.
      return `${displayName} instala aislamiento con espuma, soplado y en mantas en ${primaryCity}, ${primaryState} y pueblos cercanos. Llame al ${phoneDisplay} o pida una cotización gratis.`
  }
}

export interface BuiltMetadata {
  metadata: Metadata
  renderedTitle: string
  /** Length of the title exactly as the browser will render it, template included. */
  renderedTitleLength: number
  description: string
}

export function buildMetadata(args: BuildMetadataArgs): BuiltMetadata {
  const locale: Locale = args.locale ?? 'en'
  const rawTitle = buildTitle(args)
  const renderedTitle = renderTitle(rawTitle)
  const description = args.description ?? defaultDescription(args)
  const other = counterpart(args.path)
  const urls = { [locale]: canonicalUrl(args.path), [other.locale]: canonicalUrl(other.path) } as Record<Locale, string>
  const url = canonicalUrl(args.path)

  // A page with its own lead image keeps it. Otherwise the share image is the
  // branded one built from the real logo (npm run brand) when a logo exists, and
  // the hero photo when it does not.
  const branded = args.image ? null : brandOgImage()
  const imageName = args.image ?? config.images.hero
  const photo = imageName && hasImage(imageName) ? getImage(imageName, locale) : null
  const ogImage = branded
    ? { src: branded.url, width: branded.width, height: branded.height, alt: branded.alt }
    : photo

  const metadata: Metadata = {
    title: { absolute: renderedTitle },
    description,
    alternates: {
      canonical: url,
      // hreflang: both languages point at each other, and x-default is English.
      languages: { [HTML_LANG.en]: urls.en, [HTML_LANG.es]: urls.es, 'x-default': urls.en },
    },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      siteName: config.displayName,
      title: renderedTitle,
      description,
      url,
      ...(ogImage
        ? { images: [{ url: canonicalUrl(ogImage.src), width: ogImage.width, height: ogImage.height, alt: ogImage.alt }] }
        : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: renderedTitle,
      description,
      ...(ogImage ? { images: [canonicalUrl(ogImage.src)] } : {}),
    },
  }

  return { metadata, renderedTitle, renderedTitleLength: renderedTitle.length, description }
}
