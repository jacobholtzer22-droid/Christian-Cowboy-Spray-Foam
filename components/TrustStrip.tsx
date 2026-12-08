import { config } from '@/lib/config'
import { type Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import CountUp from './CountUp'
import Phone from './Phone'
import { PhoneIcon } from './icons'

/**
 * The strip under the hero: the phone number, then a row of facts that count up
 * as they scroll into view. Every number comes from config (years in business,
 * the length of the services list, the length of the service-area list); the
 * one word-stat, a free inspection, comes from config.offer existing. Nothing
 * here is typed copy, and a stat disappears if its source is null or empty.
 */
export default function TrustStrip({ locale }: { locale: Locale }) {
  const t = ui(locale)
  const stats: { key: string; value: React.ReactNode; label: string }[] = []
  if (config.yearsInBusiness !== null) {
    stats.push({ key: 'years', value: <CountUp to={config.yearsInBusiness} />, label: t.stats.years })
  }
  if (config.services.length > 0) {
    stats.push({ key: 'services', value: <CountUp to={config.services.length} />, label: t.stats.services })
  }
  if (config.serviceAreas.length > 0) {
    stats.push({ key: 'areas', value: <CountUp to={config.serviceAreas.length} />, label: t.stats.areas })
  }
  if (config.offer) {
    stats.push({ key: 'free', value: t.stats.free, label: t.stats.inspection })
  }
  return (
    <section aria-label={t.atAGlance} className="relative border-y border-line bg-primary-dark text-on-primary">
      <div className="mx-auto grid max-w-page gap-x-6 gap-y-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-5 lg:items-center lg:px-8">
        <div data-reveal className="flex items-center gap-3 sm:col-span-2 lg:col-span-1">
          <span aria-hidden="true" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
            <PhoneIcon className="h-5 w-5" />
          </span>
          <Phone className="text-step-1 text-on-primary" />
        </div>
        {stats.map((s, i) => (
          <div key={s.key} data-reveal style={{ ['--reveal-delay' as string]: `${(i + 1) * 90}ms` } as React.CSSProperties}>
            <p className="font-heading text-step-5 font-bold leading-none text-on-primary">{s.value}</p>
            <p className="mt-1 text-step--1 font-medium uppercase tracking-[0.12em] text-on-primary opacity-80">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
