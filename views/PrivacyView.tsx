import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import Phone from '@/components/Phone'
import { config } from '@/lib/config'
import { contentExists, loadContent, readFrontmatter } from '@/lib/content'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { breadcrumbList } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { crumbsFor } from './shared'

const CONTENT = 'privacy-policy.mdx'

export function privacyMeta(locale: Locale): Metadata {
  const fm = readFrontmatter(CONTENT, locale)
  return buildMetadata({ kind: 'privacy', locale, path: pagePath(locale, 'privacy'), description: fm.description }).metadata
}

const h2 = 'mt-10 font-heading text-2xl font-bold text-primary-dark'

/**
 * Generated from config so the legal name, site, and contact details can never
 * be stale copy from another client. content/privacy-policy.mdx, if present,
 * renders above it for any client-specific additions.
 *
 * The Spanish page says the same things in Spanish. The English policy governs
 * if the two ever differ (stated on the page).
 */
export default async function PrivacyView({ locale }: { locale: Locale }) {
  const extra = contentExists(CONTENT, locale) && locale === 'en' ? await loadContent(CONTENT, {}, locale) : null
  const host = new URL(config.domain).host
  const cf = config.contactForm
  const es = locale === 'es'

  /** The form only asks for these when config.contactForm turns them on. */
  const collectedEn = [
    cf?.address && cf.address !== 'off' ? 'the property address where the work is needed' : null,
    cf?.zip && cf.zip !== 'off' ? 'your ZIP code' : null,
    cf?.timeframe ? 'how soon you need the work done' : null,
  ].filter((v): v is string => v !== null)
  const collectedEs = [
    cf?.address && cf.address !== 'off' ? 'la dirección de la propiedad donde se necesita el trabajo' : null,
    cf?.zip && cf.zip !== 'off' ? 'su código postal' : null,
    cf?.timeframe ? 'para cuándo necesita el trabajo' : null,
  ].filter((v): v is string => v !== null)
  const collected = es ? collectedEs : collectedEn
  const and = es ? 'y' : 'and'
  const extras =
    collected.length === 0
      ? ''
      : collected.length === 1
        ? ` ${collected[0]},`
        : ` ${collected.slice(0, -1).join(', ')} ${and} ${collected.at(-1)},`

  return (
    <>
      <JsonLd data={breadcrumbList(crumbsFor(locale, 'privacy'))} />
      <PageHeader title={es ? 'Política de Privacidad' : 'Privacy Policy'} />
      {es ? (
        <article className="prose-custom mx-auto max-w-3xl px-4 pt-6 text-base leading-relaxed text-ink sm:px-6">
          <p className="mt-4 text-muted">
            Esta es una traducción de nuestra política en inglés. Si hay alguna diferencia, rige la versión en inglés.
          </p>

          <h2 className={h2}>Quiénes somos</h2>
          <p className="mt-4">
            Este sitio web, {host}, lo opera {config.legalName} (&quot;{config.displayName}&quot;). Esta política explica qué
            información recoge el sitio y cómo se usa.
          </p>

          <h2 className={h2}>La información que usted nos manda</h2>
          <p className="mt-4">
            Cuando envía el formulario de contacto, recibimos el nombre, el número de teléfono, el correo electrónico,{extras} y
            el mensaje que escribe, junto con datos técnicos básicos como su dirección IP y el tipo de navegador. Usamos esta
            información para responder a su solicitud, preparar una cotización y programar el trabajo. No la vendemos.
          </p>

          <h2 className={h2}>Mensajes de texto</h2>
          <p className="mt-4">
            Si marca la casilla de consentimiento en el formulario, {config.displayName} puede enviarle mensajes de texto sobre
            su solicitud. El consentimiento no es una condición para comprar. Pueden aplicar tarifas de mensajes y datos.
            Responda STOP a cualquier mensaje para dejar de recibirlos, o HELP para pedir ayuda. La información de su teléfono
            móvil no se comparte con terceros con fines de mercadeo.
          </p>

          <h2 className={h2}>Proveedores de servicio</h2>
          <p className="mt-4">
            Los formularios llegan a nosotros mediante una plataforma de manejo de clientes que opera Align and Acquire en
            nuestro nombre, y que los guarda para que podamos dar seguimiento. El sitio está alojado con un proveedor
            comercial de alojamiento web, que puede registrar datos normales de cada visita.
          </p>

          <h2 className={h2}>Cookies y estadísticas</h2>
          <p className="mt-4">
            Contamos las visitas a este sitio sin cookies: registramos la página que se vio, el sitio desde el que llegó, las
            etiquetas de las campañas de anuncios y una ubicación aproximada (país, región y ciudad). Nunca guardamos su
            dirección IP.
          </p>
          <p className="mt-4">
            Si hace clic en OK en el aviso de cookies, también usamos PostHog para ver cómo usa este sitio (clics, desplazamiento
            y una repetición de su visita, con todo lo que escribe oculto). Puede cambiar su decisión en cualquier momento con
            el enlace de configuración de cookies al final de cada página. Si su navegador envía una señal de Global Privacy
            Control, dejamos esto desactivado.
          </p>

          <h2 className={h2}>Sus opciones</h2>
          <p className="mt-4">
            Puede pedirnos que corrijamos o borremos la información que nos envió en cualquier momento. Llame al <Phone />{' '}
            {config.email ? (
              <>
                o escriba a{' '}
                <a href={`mailto:${config.email}`} className="font-medium text-primary underline-offset-2 hover:underline">
                  {config.email}
                </a>
              </>
            ) : null}{' '}
            y nos encargaremos.
          </p>
        </article>
      ) : (
        <article className="prose-custom mx-auto max-w-3xl px-4 pt-6 text-base leading-relaxed text-ink sm:px-6">
          {extra?.content}

          <h2 className={h2}>Who we are</h2>
          <p className="mt-4">
            This website, {host}, is operated by {config.legalName} (&quot;{config.displayName}&quot;). This policy explains what
            information the site collects and how it is used.
          </p>

          <h2 className={h2}>Information you send us</h2>
          <p className="mt-4">
            When you submit the contact form, we receive the name, phone number, email address,{extras} and message you
            enter, along with basic technical details such as your IP address and browser type. We use this information to
            respond to your request, prepare a quote, and schedule work. We do not sell it.
          </p>

          <h2 className={h2}>Text messages</h2>
          <p className="mt-4">
            If you check the consent box on the contact form, {config.displayName} may send you text messages about your request.
            Consent is not a condition of purchase. Message and data rates may apply. Reply STOP to any message to opt out, or
            reply HELP for assistance. Mobile information is not shared with third parties for marketing purposes.
          </p>

          <h2 className={h2}>Service providers</h2>
          <p className="mt-4">
            Form submissions are delivered to us through a customer relationship platform operated on our behalf by Align and
            Acquire, which stores them so we can follow up. The site is hosted by a commercial hosting provider, which may
            log standard request data.
          </p>

          <h2 className={h2}>Cookies and analytics</h2>
          <p className="mt-4">
            We count visits to this site without cookies: we log the page viewed, the site that linked here, ad campaign tags and an approximate location (country, region and city), and we never store your IP address.
          </p>
          <p className="mt-4">
            If you click OK on the cookie banner, we also use PostHog to record how you use this site (clicks, scrolling and a replay of your visit, with anything you type hidden); you can change your choice at any time with the Cookie settings link at the bottom of every page, and if your browser sends a Global Privacy Control signal we leave this off.
          </p>

          <h2 className={h2}>Your choices</h2>
          <p className="mt-4">
            You can ask us to correct or delete the information you sent us at any time. Call <Phone /> {config.email ? (
              <>
                or email{' '}
                <a href={`mailto:${config.email}`} className="font-medium text-primary underline-offset-2 hover:underline">
                  {config.email}
                </a>
              </>
            ) : null}{' '}
            and we will take care of it.
          </p>
        </article>
      )}
    </>
  )
}
