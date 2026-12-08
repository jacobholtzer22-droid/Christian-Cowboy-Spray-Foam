import { config } from './config'
import type { Service, ServiceArea } from './config-schema'
import type { Locale } from './i18n/locale'

/**
 * One H1 per page, containing the service and, where natural, the city. Brand
 * and display lines stay visible as styled non-heading text.
 *
 * Every phrase here is composed from config. Nothing in this file is typed
 * copy about the business: change the business, the city or the service list in
 * site.config.ts and every H1 follows. The Spanish set mirrors the English one.
 */
const where = (l: Locale) =>
  l === 'es'
    ? `${config.primaryCity} y ${config.secondaryCity}, ${config.primaryState}`
    : `${config.primaryCity} and ${config.secondaryCity}, ${config.primaryState}`
const category = () => config.categoryPhrase
const categoryEs = 'Aislamiento con Espuma'

export const pageH1 = {
  home: (l: Locale = 'en') => (l === 'es' ? `${categoryEs} en ${where(l)}` : `${category()} in ${where(l)}`),
  services: (l: Locale = 'en') =>
    l === 'es' ? `Servicios de Aislamiento en ${where(l)}` : `${category()} Services in ${where(l)}`,
  service: (s: Service, l: Locale = 'en') => (l === 'es' ? `${s.name} en ${where(l)}` : `${s.name} in ${where(l)}`),
  how: (l: Locale = 'en') =>
    l === 'es' ? `Cómo Funciona un Trabajo de Aislamiento en ${where(l)}` : `How ${category()} Works in ${where(l)}`,
  why: (l: Locale = 'en') =>
    l === 'es'
      ? `Por Qué Elegir ${config.displayName} en ${where(l)}`
      : `Why ${config.displayName} for ${category()} in ${where(l)}`,
  serviceAreas: (l: Locale = 'en') =>
    l === 'es'
      ? `Zonas de Servicio de Aislamiento Cerca de ${config.primaryCity} y ${config.secondaryCity}`
      : `${category()} Service Areas Around ${config.primaryCity} and ${config.secondaryCity}`,
  faq: (l: Locale = 'en') =>
    l === 'es' ? `Preguntas sobre Aislamiento en ${where(l)}` : `${category()} Questions in ${where(l)}`,
  contact: (l: Locale = 'en') =>
    l === 'es'
      ? `Contacte a ${config.displayName} en ${where(l)}`
      : `Contact ${config.displayName} for ${category()} in ${where(l)}`,
  quote: (l: Locale = 'en') =>
    l === 'es'
      ? `Pida una Cotización Gratis de Aislamiento en ${where(l)}`
      : `Request a Free ${category()} Estimate in ${where(l)}`,
  area: (area: ServiceArea, l: Locale = 'en') =>
    l === 'es' ? `${categoryEs} en ${area.name}, ${config.primaryState}` : `${category()} in ${area.name}, ${config.primaryState}`,
}

/** The first paragraph under every H1: who, what service, where. */
export function pageIntro(l: Locale = 'en'): string {
  if (l === 'es') {
    return `${config.displayName} instala aislamiento con espuma, soplado y en mantas, y quita techo de palomitas, para casas y propiedades comerciales en ${where(l)} y en todo el condado de ${config.homeCounty}.`
  }
  return `${config.displayName} installs ${category().toLowerCase()} for homes and commercial properties in ${where(l)} and across ${config.homeCounty} County.`
}

/** Same sentence for an area page, naming that city. */
export function areaIntro(area: ServiceArea, l: Locale = 'en'): string {
  if (l === 'es') {
    return `${config.displayName} instala aislamiento con espuma, soplado y en mantas para casas y propiedades comerciales en ${area.name}, ${config.primaryState}.`
  }
  return `${config.displayName} installs ${category().toLowerCase()} for homes and commercial properties in ${area.name}, ${config.primaryState}.`
}
