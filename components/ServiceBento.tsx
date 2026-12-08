import Link from 'next/link'
import type { CSSProperties } from 'react'
import { hasImage } from '@/lib/images'
import { servicePath, type Locale } from '@/lib/i18n/locale'
import { localizedConfig } from '@/lib/i18n/localized'
import { ui } from '@/lib/i18n/strings'
import { focusable } from '@/lib/ui'
import Img from './Img'
import Section, { type SectionTone } from './Section'

const isClientPhoto = (name: string | null): name is string =>
  name !== null && hasImage(name) && !name.startsWith('stock-')

const spans = ['lg:col-span-5', 'lg:col-span-4', 'lg:col-span-3']

/**
 * Homepage services as a bento grid. A card gets a photograph only when the
 * service has one of the client's own photos; licensed stock (batt, removal) and
 * services with no photo yet (popcorn ceiling removal) get a solid text card, so
 * a stock image is never read as this company's work and nothing is invented.
 */
export default function ServiceBento({ locale, tone = 'base' }: { locale: Locale; tone?: SectionTone }) {
  const t = ui(locale)
  const services = localizedConfig(locale).services
  const photo = services.filter((s) => isClientPhoto(s.image))
  const plain = services.filter((s) => !isClientPhoto(s.image))
  if (services.length === 0) return null

  return (
    <Section tone={tone} labelledBy="bento-heading">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end" data-reveal>
        <h2 id="bento-heading" className="font-heading text-section font-bold text-ink">
          {t.whatWeInstall}
        </h2>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {photo.map((s, i) => (
          <li
            key={s.slug}
            data-reveal
            style={{ ['--reveal-delay' as string]: `${i * 90}ms` } as CSSProperties}
            className={`zoom-img lift group relative min-h-[22rem] overflow-hidden rounded-card border border-line bg-primary-dark ${spans[i % spans.length] ?? 'lg:col-span-4'} ${i === photo.length - 1 && photo.length % 2 === 1 ? 'md:col-span-2' : ''}`}
          >
            {s.image && (
              <Img
                name={s.image}
                locale={locale}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: 'linear-gradient(0deg, rgb(12 27 51 / 0.92) 0%, rgb(12 27 51 / 0.55) 45%, rgb(12 27 51 / 0) 80%)' }}
            />
            <Link
              href={servicePath(locale, s.slug)}
              className={`relative flex h-full min-h-[22rem] flex-col justify-end p-6 text-on-primary ${focusable}`}
            >
              <h3 className="font-heading text-step-3 font-bold text-on-primary">{s.name}</h3>
              <p className="mt-2 max-w-measure-narrow text-step--1 text-on-primary opacity-90">{s.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-step--1 font-semibold text-on-primary">
                {t.requestQuote}
                <span aria-hidden="true" className="nudge-arrow">
                  &rarr;
                </span>
              </span>
            </Link>
          </li>
        ))}
        {plain.map((s, i) => (
          <li
            key={s.slug}
            data-reveal
            style={{ ['--reveal-delay' as string]: `${(photo.length + i) * 90}ms` } as CSSProperties}
            className={`lift relative rounded-card border border-line bg-surface lg:col-span-4 ${i === plain.length - 1 && plain.length % 2 === 1 && photo.length % 2 === 0 ? 'md:col-span-2' : ''}`}
          >
            <div aria-hidden="true" className="strip-spectrum absolute inset-x-4 top-0" />
            <Link href={servicePath(locale, s.slug)} className={`group flex h-full flex-col p-6 ${focusable}`}>
              <span className="font-heading text-step-2 font-bold text-accent-ink">{String(photo.length + i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-heading text-step-2 font-bold text-ink group-hover:text-accent-ink">{s.name}</h3>
              <p className="mt-2 text-ink-soft">{s.shortDescription}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-step--1 font-semibold text-accent-ink">
                {t.requestQuote}
                <span aria-hidden="true" className="nudge-arrow">
                  &rarr;
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
