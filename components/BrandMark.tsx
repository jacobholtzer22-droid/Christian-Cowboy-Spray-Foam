import Link from 'next/link'
import { config } from '@/lib/config'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { focusable } from '@/lib/ui'
import theme from '@/theme'

/**
 * Every logo slot on the site goes through this one component: header, hero,
 * footer, CTA band and mobile call bar. It renders theme.logo when one is set
 * and the wordmark (config.displayName, set in type) when it is not. It never
 * draws or crops a mark of its own. The wordmark is the fallback and is
 * deliberately plain, so a real logo drops in with no layout change.
 */
export type BrandSize = 'header' | 'hero' | 'footer' | 'compact'

const logoHeight: Record<BrandSize, string> = {
  header: 'h-10 md:h-11',
  hero: 'h-16 md:h-20',
  footer: 'h-12',
  compact: 'h-7',
}

const wordmarkSize: Record<BrandSize, string> = {
  header: 'text-step-2 md:text-step-3',
  hero: 'text-step-3 md:text-step-4',
  footer: 'text-step-3',
  compact: 'text-step-1',
}

export function Wordmark({ size = 'header', className = '' }: { size?: BrandSize; className?: string }) {
  const [first, ...rest] = config.displayName.split(' ')
  return (
    <span
      className={`whitespace-nowrap font-heading font-bold uppercase leading-none tracking-[0.04em] ${wordmarkSize[size]} ${className}`}
    >
      <span className="text-ink">{first}</span>
      {rest.length > 0 && <span className="text-accent-ink"> {rest.join(' ')}</span>}
    </span>
  )
}

/** The mark alone, not a link. */
export function BrandImage({ size = 'header', className = '' }: { size?: BrandSize; className?: string }) {
  const logo = theme.logo
  // The logo's alt is the business name; the wordmark is real text and needs none.
  return logo ? (
    <img src={logo.src} alt={logo.alt} className={`${logoHeight[size]} w-auto ${className}`} />
  ) : (
    <Wordmark size={size} className={className} />
  )
}

/** The mark as a link home, in the visitor's language. */
export default function BrandMark({ locale, size = 'header' }: { locale: Locale; size?: BrandSize }) {
  return (
    <Link
      href={pagePath(locale, 'home')}
      aria-label={config.displayName}
      className={`inline-flex min-h-[44px] items-center ${focusable}`}
    >
      <BrandImage size={size} />
    </Link>
  )
}

/**
 * Section divider carrying the brand. With a logo it sits centered on the rule;
 * without one it is a plain rule with a small orange square, never a faked mark.
 */
export function BrandDivider({ className = '' }: { className?: string }) {
  const logo = theme.logo
  return (
    <div aria-hidden="true" className={`mx-auto flex max-w-page items-center gap-4 px-4 lg:px-8 ${className}`}>
      <span className="h-px flex-1 bg-line" />
      {logo ? <img src={logo.src} alt={logo.alt} className="h-6 w-auto opacity-80" /> : <span className="h-2 w-2 rotate-45 bg-accent" />}
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
