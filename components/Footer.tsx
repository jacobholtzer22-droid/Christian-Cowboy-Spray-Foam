import Link from 'next/link'
import { config } from '@/lib/config'
import { areaPath, pagePath, servicePath, type Locale } from '@/lib/i18n/locale'
import { dayName, localizedConfig, timeLabel } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import { footerLinks } from '@/lib/navigation'
import { focusable, linkAccent, linkQuiet } from '@/lib/ui'
import { BrandImage } from './BrandMark'
import NavLink from './NavLink'
import { PhoneIcon } from './icons'
import Phone from './Phone'

const columnHeading = 'font-heading text-step-0 font-semibold text-ink'
/** 44px minimum tap target for the quick links, per row. */
const tapRow = 'flex min-h-[44px] items-center'

function handle(url: string): string {
  return `@${new URL(url).pathname.replace(/\//g, '')}`
}

export default function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear()
  const instagram = config.profiles.instagram ?? null
  const t = ui(locale)
  const c = localizedConfig(locale)

  return (
    <footer className="relative border-t border-line bg-bg">
      <div aria-hidden="true" className="strip-spectrum absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-page gap-10 px-4 pb-12 pt-16 md:grid-cols-2 md:pt-24 lg:grid-cols-4 lg:px-8">
        <div>
          <Link
            href={pagePath(locale, 'home')}
            aria-label={config.displayName}
            className={`inline-flex min-h-[44px] items-center ${focusable}`}
          >
            <BrandImage size="footer" />
          </Link>
          <p className="mt-4 max-w-measure text-step--1 text-ink-soft">
            {c.footerBlurb} {c.tagline}
          </p>
        </div>

        <div>
          <h2 className={columnHeading}>{t.footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-step--1 text-ink-soft">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 text-accent-ink" />
              <Phone className="text-ink-soft" />
            </li>
            {config.email && (
              <li>
                <a href={`mailto:${config.email}`} className={linkQuiet}>
                  {config.email}
                </a>
              </li>
            )}
            {config.hours?.map((h) => (
              <li key={h.day}>{t.footer.hoursFmt(dayName(locale, h.day), timeLabel(locale, h.open), timeLabel(locale, h.close))}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={columnHeading}>{t.footer.quickLinks}</h2>
          {/* Every row is at least 44px tall, so the quick links are comfortable tap targets on a phone. */}
          <ul className="mt-2 text-step--1">
            <li>
              <NavLink href={pagePath(locale, 'home')} className={tapRow}>
                {t.nav.home}
              </NavLink>
            </li>
            {c.services.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(locale, s.slug)} className={`${linkQuiet} ${tapRow}`}>
                  {s.name}
                </Link>
              </li>
            ))}
            {footerLinks(locale).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`${linkQuiet} ${tapRow}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={columnHeading}>{t.footer.areas}</h2>
          <ul className="mt-4 space-y-3 text-step--1 text-ink-soft">
            {config.serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={areaPath(locale, a.slug)} className={linkQuiet}>
                  {a.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={pagePath(locale, 'serviceAreas')} className={linkAccent}>
                {t.footer.viewAllAreas} <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-4 py-6 text-step--1 text-muted lg:px-8">
          <p>{t.footer.rights(year, config.legalName)}</p>
          <p className="flex flex-wrap gap-5">
            <Link href={pagePath(locale, 'privacy')} className={linkQuiet}>
              {t.footer.privacy}
            </Link>
            <a href="#" data-aa-cookie-settings hidden className={linkQuiet}>
              {t.footer.cookies}
            </a>
            {instagram && (
              <a href={instagram} rel="noopener" target="_blank" className={linkQuiet}>
                {handle(instagram)}
              </a>
            )}
            <a href="https://www.alignandacquire.com" rel="noopener" target="_blank" className={linkQuiet}>
              {t.footer.siteBy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
