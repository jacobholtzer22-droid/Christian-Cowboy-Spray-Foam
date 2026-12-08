import { areaPath, pagePath, servicePath, type Locale } from './i18n/locale'
import { dayName, localizedConfig, timeLabel } from './i18n/localized'

/** Plain-text summary for LLM crawlers, generated from config, one per language. */
export function llmsText(locale: Locale): string {
  const c = localizedConfig(locale)
  const es = locale === 'es'
  const url = (p: string) => new URL(p, c.domain).toString()
  const names = c.services.map((s) => s.name.toLowerCase()).join(', ')
  const lines: string[] = [
    `# ${c.displayName}`,
    '',
    `> ${c.tagline}`,
    '',
    es
      ? `${c.displayName} ofrece ${names} para casas y propiedades comerciales en ${c.primaryCity} y ${c.secondaryCity}, ${c.primaryState}, y en todo el condado de ${c.homeCounty}.`
      : `${c.displayName} provides ${names} for homes and commercial properties in ${c.primaryCity} and ${c.secondaryCity}, ${c.primaryState}, and across ${c.homeCounty} County.`,
    '',
    es ? '## Contacto' : '## Contact',
    `- ${es ? 'Teléfono' : 'Phone'}: ${c.phoneDisplay}`,
    ...(c.email ? [`- ${es ? 'Correo' : 'Email'}: ${c.email}`] : []),
    ...(c.address ? [`- ${es ? 'Dirección' : 'Address'}: ${c.address.street}, ${c.address.city}, ${c.address.state} ${c.address.zip}`] : []),
    `- ${es ? 'Sitio web' : 'Website'}: ${c.domain}`,
    `- ${es ? 'Pida una cotización gratis' : 'Request a free estimate'}: ${url(pagePath(locale, 'quote'))}`,
    `- ${es ? 'Página de contacto' : 'Contact page'}: ${url(pagePath(locale, 'contact'))}`,
    es ? `- English version: ${url('/')}` : `- Versión en español: ${url('/es')}`,
    '',
    es ? '## Servicios' : '## Services',
    ...c.services.map((s) => `- [${s.name}](${url(servicePath(locale, s.slug))}): ${s.shortDescription}`),
    `- ${es ? 'Todos los servicios' : 'All services'}: ${url(pagePath(locale, 'services'))}`,
    '',
    es ? '## Preguntas frecuentes' : '## Common questions',
    ...[...c.services.flatMap((s) => s.faqs), ...c.faqs].map((f) => `- ${f.q} ${f.a}`),
    `- ${es ? 'Más' : 'More'}: ${url(pagePath(locale, 'faq'))}`,
    '',
    es ? '## Zonas de servicio' : '## Service areas',
    ...c.serviceAreas.map((a) => `- [${a.name}](${url(areaPath(locale, a.slug))})`),
    `- ${es ? 'Todas las zonas' : 'All areas'}: ${url(pagePath(locale, 'serviceAreas'))}`,
  ]
  if (c.hours) {
    lines.push(
      '',
      es ? '## Horario' : '## Hours',
      ...c.hours.map((h) => `- ${dayName(locale, h.day)}: ${timeLabel(locale, h.open)} ${es ? 'a' : 'to'} ${timeLabel(locale, h.close)}`),
    )
  }
  const facts: string[] = []
  if (c.yearsInBusiness !== null) facts.push(`- ${es ? 'Años de experiencia' : 'Years in business'}: ${c.yearsInBusiness}`)
  if (c.insured === true) facts.push(`- ${es ? 'Con seguro' : 'Insured'}: ${es ? 'sí' : 'yes'}`)
  if (c.licenseNumber) facts.push(`- ${es ? 'Licencia' : 'License'}: ${c.licenseNumber}`)
  if (facts.length) lines.push('', es ? '## Credenciales' : '## Credentials', ...facts)
  lines.push(
    '',
    es ? '## Páginas' : '## Pages',
    `- [${es ? 'Cómo Funciona' : 'How It Works'}](${url(pagePath(locale, 'how'))})`,
    `- [${es ? 'Cotización Gratis' : 'Request a Free Estimate'}](${url(pagePath(locale, 'quote'))})`,
    `- [${es ? 'Zonas de Servicio' : 'Service Areas'}](${url(pagePath(locale, 'serviceAreas'))})`,
    `- [${es ? 'Por Qué' : 'Why'} ${c.displayName}](${url(pagePath(locale, 'why'))})`,
    `- [${es ? 'Preguntas' : 'FAQ'}](${url(pagePath(locale, 'faq'))})`,
    `- [${es ? 'Política de Privacidad' : 'Privacy Policy'}](${url(pagePath(locale, 'privacy'))})`,
    `- [Sitemap](${url('/sitemap.xml')})`,
  )
  return lines.join('\n') + '\n'
}
