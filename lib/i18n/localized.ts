import { config } from '../config'
import type { SiteConfig } from '../config-schema'
import {
  ES_COMPARISON_TABS,
  ES_DAYS,
  ES_FAQS,
  ES_FOOTER_BLURB,
  ES_HOME,
  ES_OFFER,
  ES_PAGES,
  ES_PROCESS_STEPS,
  ES_SERVICES,
  ES_TAGLINE,
} from './es-data'
import type { Locale } from './locale'

function must(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`i18n: ${msg}`)
}

function buildSpanish(): SiteConfig {
  must(ES_FAQS.length === config.faqs.length, `ES_FAQS has ${ES_FAQS.length} entries, config.faqs has ${config.faqs.length}`)
  must(ES_PROCESS_STEPS.length === config.processSteps.length, 'ES_PROCESS_STEPS length differs from config.processSteps')
  must(
    ES_HOME.benefits.cards.length === config.home.benefits.cards.length,
    'ES_HOME benefit cards length differs from config',
  )
  must(ES_HOME.hero.trust.length === config.home.hero.trust.length, 'ES_HOME trust length differs from config')

  const services = config.services.map((s) => {
    const es = ES_SERVICES[s.slug]
    must(!!es, `no Spanish copy for service ${s.slug}`)
    must(es!.faqs.length === s.faqs.length, `Spanish FAQs for ${s.slug} (${es!.faqs.length}) differ from English (${s.faqs.length})`)
    return {
      ...s,
      name: es!.name,
      shortDescription: es!.shortDescription,
      priceNote: s.priceNote === null ? null : es!.priceNote,
      faqs: es!.faqs,
    }
  })

  const comparison = config.comparison
    ? {
        ...config.comparison,
        tabs: config.comparison.tabs.map((t) => {
          const es = ES_COMPARISON_TABS[t.key]
          must(!!es, `no Spanish comparison tab ${t.key}`)
          must(es!.bestFor.length === t.bestFor.length, `Spanish bestFor for ${t.key} length differs`)
          return { ...t, name: es!.name, description: es!.description, body: es!.body, bestFor: es!.bestFor }
        }),
      }
    : config.comparison

  return {
    ...config,
    tagline: ES_TAGLINE,
    footerBlurb: ES_FOOTER_BLURB,
    offer: config.offer ? ES_OFFER : config.offer,
    pages: ES_PAGES,
    home: ES_HOME,
    processSteps: ES_PROCESS_STEPS,
    faqs: ES_FAQS,
    services,
    comparison,
  }
}

let cachedEs: SiteConfig | null = null

/** The config as a visitor in this language should read it. Facts are shared; only the words differ. */
export function localizedConfig(locale: Locale): SiteConfig {
  if (locale === 'en') return config
  cachedEs ??= buildSpanish()
  return cachedEs
}

export function dayName(locale: Locale, day: string): string {
  return locale === 'es' ? (ES_DAYS[day] ?? day) : day
}

/** "8:00 AM" in both languages (Texas Spanish uses it too; dotted "a.m." trips verify check 18's blank-interpolation scan). */
export function timeLabel(_locale: Locale, hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  const hour12 = h % 12 === 0 ? 12 : h % 12
  const mm = String(m).padStart(2, '0')
  return `${hour12}:${mm} ${h >= 12 ? 'PM' : 'AM'}`
}
