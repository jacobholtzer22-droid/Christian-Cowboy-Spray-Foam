import { config } from '@/lib/config'
import { dayName, timeLabel } from '@/lib/i18n/localized'
import type { Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import Phone from './Phone'

/** Phone always; email, address, and hours only when known. */
export default function ContactDetails({ locale = 'en' }: { locale?: Locale } = {}) {
  const t = ui(locale)
  return (
    <div className="rounded-site border border-line bg-surface p-6 text-step--1">
      <h2 className="font-heading text-step-1 font-semibold text-ink">{t.reach(config.displayName)}</h2>
      <dl className="mt-4 space-y-3">
        <div>
          <dt className="font-semibold text-ink">{t.phone}</dt>
          <dd>
            <Phone className="text-accent-ink" />
          </dd>
        </div>
        {config.email && (
          <div>
            <dt className="font-semibold text-ink">{t.email}</dt>
            <dd>
              <a href={`mailto:${config.email}`} className="text-accent-ink underline-offset-2 hover:underline">
                {config.email}
              </a>
            </dd>
          </div>
        )}
        {config.address && (
          <div>
            <dt className="font-semibold text-ink">{t.address}</dt>
            <dd>
              <address className="not-italic text-muted">
                {config.address.street}
                <br />
                {config.address.city}, {config.address.state} {config.address.zip}
              </address>
            </dd>
          </div>
        )}
        {config.hours && (
          <div>
            <dt className="font-semibold text-ink">{t.hours}</dt>
            <dd>
              <ul className="text-muted">
                {config.hours.map((h) => (
                  <li key={h.day}>{t.footer.hoursFmt(dayName(locale, h.day), timeLabel(locale, h.open), timeLabel(locale, h.close))}</li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
    </div>
  )
}
