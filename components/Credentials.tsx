import { config } from '@/lib/config'
import { type Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'

/**
 * Trust line built only from facts that exist. Renders nothing at all when
 * every credential is null, so there is never an empty slot asking to be filled.
 */
export default function Credentials({ className = '', locale = 'en' }: { className?: string; locale?: Locale }) {
  const t = ui(locale)
  const items: string[] = []
  if (config.yearsInBusiness !== null) items.push(t.yearsInBusiness(config.yearsInBusiness))
  if (config.insured === true) items.push(t.fullyInsured)
  if (config.licenseNumber) items.push(t.license(config.licenseNumber))
  if (items.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-step--1 font-medium text-ink ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  )
}
