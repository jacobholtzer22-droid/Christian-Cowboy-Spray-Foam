'use client'

/**
 * Spanish contact form. ContactForm.tsx is sealed and stays untouched, so this
 * is its own file with the same contract:
 *
 * - same CONTACT_ENDPOINT, same HONEYPOT_FIELD (inside a hidden wrapper), same
 *   payload keys { name, phone, email, message, smsConsent, businessSlug,
 *   [HONEYPOT]: honeypot }. No new key is introduced.
 * - the same <form data-endpoint> that is swapped for a role="status" thank-you
 *   only after a 2xx, which is what components/GoogleTag.tsx watches to fire the
 *   form conversion. So Spanish leads are tracked exactly like English ones.
 * - the labelled lines in `message` keep their English labels and English option
 *   values (Service:, ZIP:, Timeframe:), so the owner and the platform read the
 *   same fields on every lead. Only the words on screen are Spanish.
 * - the lead is marked as Spanish-language with a first line "Language: Spanish"
 *   in `message`, the only place the payload has room for it.
 */

import { useState, type FormEvent } from 'react'
import { config, CONTACT_ENDPOINT, HONEYPOT_FIELD } from '@/lib/config'
import { ES_FORM } from '@/lib/i18n/es-data'
import { localizedConfig } from '@/lib/i18n/localized'

type Status = 'idle' | 'sending' | 'done' | 'error'

const ZIP_PATTERN = /^\d{5}(-\d{4})?$/
const NOT_SURE = 'Not sure yet'

export default function ContactFormEs() {
  const [status, setStatus] = useState<Status>('idle')
  const [smsConsent, setSmsConsent] = useState(false)
  const [validation, setValidation] = useState('')
  const [invalidField, setInvalidField] = useState('')

  const opts = config.contactForm
  const es = localizedConfig('es')
  const timeframe = opts?.timeframe
  const wantsZip = !!opts && opts.zip !== undefined && opts.zip !== 'off'
  const zipRequired = opts?.zip === 'required'
  const timeframeRequired = timeframe?.required === true
  const emailRequired = opts?.emailRequired === true
  const serviceDropdown = opts?.serviceDropdown === true

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setValidation('')
    setInvalidField('')
    const data = new FormData(event.currentTarget)
    const read = (key: string) => String(data.get(key) ?? '').trim()

    const name = read('name')
    const phone = read('phone')
    const email = read('email')
    const typed = read('message')
    const service = read('service')
    const zip = read('addressZip')
    const timeframeAnswer = read('timeframe')
    const honeypot = String(data.get(HONEYPOT_FIELD) ?? '')

    if (!name) {
      setValidation('Por favor escriba su nombre.')
      setInvalidField('name')
      return
    }
    if (!phone) {
      setValidation('Por favor escriba un número de teléfono para poder comunicarnos con usted.')
      setInvalidField('phone')
      return
    }
    if (emailRequired && !email) {
      setValidation('Por favor escriba su correo electrónico.')
      setInvalidField('email')
      return
    }
    if (zipRequired && !zip) {
      setValidation('Por favor escriba su código postal.')
      setInvalidField('addressZip')
      return
    }
    if (zip && !ZIP_PATTERN.test(zip)) {
      setValidation('Por favor escriba un código postal de 5 dígitos, por ejemplo 76234.')
      setInvalidField('addressZip')
      return
    }
    if (timeframeRequired && !timeframeAnswer) {
      setValidation(`Por favor escoja una opción en: ${ES_FORM.timeframeLabel}`)
      setInvalidField('timeframe')
      return
    }

    // Same fixed order as the English form, with the Spanish marker first.
    const labelled: string[] = ['Language: Spanish']
    if (serviceDropdown && service) labelled.push(`Service: ${service}`)
    if (wantsZip && zip) labelled.push(`ZIP: ${zip}`)
    if (timeframe && timeframeAnswer) labelled.push(`Timeframe: ${timeframeAnswer}`)
    const message = `${labelled.join('\n')}\n\n${typed}`

    setStatus('sending')
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: email || undefined,
          message,
          smsConsent,
          businessSlug: config.businessSlug,
          [HONEYPOT_FIELD]: honeypot,
        }),
      })
      // Only a 2xx may show the success state; anything else puts the phone on screen.
      if (!res.ok) {
        setStatus('error')
        return
      }
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-[var(--radius)] border border-line bg-surface p-8 text-center" role="status">
        <h2 className="font-heading text-2xl font-bold text-primary-dark">Gracias, recibimos su mensaje.</h2>
        <p className="mt-2 text-muted">
          Alguien de {config.displayName} le responderá. Si es urgente, llame al{' '}
          <a href={`tel:${config.phone}`} className="font-semibold text-primary">
            {config.phoneDisplay}
          </a>
          .
        </p>
      </div>
    )
  }

  const field =
    'mt-1 w-full rounded-[var(--radius)] border border-line bg-surface px-3 py-2 text-base text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-soft'
  const invalidProps = (name: string) =>
    invalidField === name ? { 'aria-invalid': true as const, 'aria-describedby': 'contact-validation' } : {}
  const optional = <span className="font-normal text-muted">(opcional)</span>

  return (
    <form
      onSubmit={handleSubmit}
      data-endpoint={CONTACT_ENDPOINT}
      noValidate
      lang="es"
      className="rounded-[var(--radius)] border border-line bg-surface p-6 sm:p-8"
    >
      <div hidden>
        <label htmlFor={`${HONEYPOT_FIELD}-input`}>Deje este campo vacío</label>
        <input id={`${HONEYPOT_FIELD}-input`} type="text" name={HONEYPOT_FIELD} autoComplete="off" tabIndex={-1} aria-hidden="true" defaultValue="" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-semibold text-ink">
            Nombre
          </label>
          <input id="contact-name" name="name" type="text" required autoComplete="name" className={field} {...invalidProps('name')} />
        </div>
        <div>
          <label htmlFor="contact-phone" className="text-sm font-semibold text-ink">
            Teléfono
          </label>
          <input id="contact-phone" name="phone" type="tel" required autoComplete="tel" className={field} {...invalidProps('phone')} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className="text-sm font-semibold text-ink">
            Correo electrónico {!emailRequired && optional}
          </label>
          <input id="contact-email" name="email" type="email" required={emailRequired} autoComplete="email" className={field} {...invalidProps('email')} />
        </div>

        {serviceDropdown && (
          <div className="sm:col-span-2">
            <label htmlFor="contact-service" className="text-sm font-semibold text-ink">
              ¿Qué necesita? {optional}
            </label>
            <select id="contact-service" name="service" defaultValue="" className={field}>
              <option value="">Escoja una</option>
              {config.services.map((s, i) => (
                // The value stays the English service name so the lead reads the same as every other lead.
                <option key={s.slug} value={s.name}>
                  {es.services[i]?.name ?? s.name}
                </option>
              ))}
              <option value={NOT_SURE}>Todavía no estoy seguro</option>
            </select>
          </div>
        )}

        {wantsZip && (
          <div className="sm:col-span-2">
            <label htmlFor="contact-address-zip" className="text-sm font-semibold text-ink">
              Código postal {!zipRequired && optional}
            </label>
            <input
              id="contact-address-zip"
              name="addressZip"
              type="text"
              required={zipRequired}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={10}
              placeholder="76234"
              className={field}
              {...invalidProps('addressZip')}
            />
          </div>
        )}

        {timeframe && (
          <div className="sm:col-span-2">
            <label htmlFor="contact-timeframe" className="text-sm font-semibold text-ink">
              {ES_FORM.timeframeLabel} {!timeframeRequired && optional}
            </label>
            <select id="contact-timeframe" name="timeframe" defaultValue="" required={timeframeRequired} className={field} {...invalidProps('timeframe')}>
              <option value="">Escoja una</option>
              {timeframe.options.map((o, i) => (
                <option key={o} value={o}>
                  {ES_FORM.timeframeOptions[i] ?? o}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="text-sm font-semibold text-ink">
            {ES_FORM.messageLabel}
          </label>
          <textarea id="contact-message" name="message" rows={4} className={field} placeholder={ES_FORM.messagePlaceholder} />
        </div>
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="smsConsent" checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
        <span>
          Sí, {config.displayName} puede enviarme mensajes de texto sobre mi solicitud. Pueden aplicar tarifas de mensajes y datos. Responda STOP para dejar de recibirlos en cualquier momento.
        </span>
      </label>

      {validation && (
        <p id="contact-validation" className="mt-4 text-sm font-semibold text-accent-dark" role="alert">
          {validation}
        </p>
      )}
      {status === 'error' && (
        <p className="mt-4 text-sm font-semibold text-accent-dark" role="alert">
          No pudimos enviar su mensaje. Por favor llame al{' '}
          <a href={`tel:${config.phone}`} className="underline">
            {config.phoneDisplay}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 w-full rounded-[var(--radius)] bg-accent px-6 py-3 text-base font-semibold text-on-accent hover:bg-accent-dark disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? 'Enviando' : ES_FORM.submitLabel}
      </button>
    </form>
  )
}
