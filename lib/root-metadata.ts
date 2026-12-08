import type { Metadata } from 'next'
import { brandIcons } from './brand'
import { config } from './config'
import type { Locale } from './i18n/locale'
import { buildTitle, renderTitle, TITLE_TEMPLATE } from './seo'

/** Layout-level metadata, per language. Every page overrides title and description. */
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(config.domain),
    title: {
      default: renderTitle(buildTitle({ kind: 'home', locale })),
      template: TITLE_TEMPLATE,
    },
    applicationName: config.displayName,
    // Favicon and app icons come from the real logo when there is one; none otherwise.
    icons: brandIcons(),
    // Pre-launch state lives in ONE place, config.prelaunch. The X-Robots-Tag
    // header in vercel.json is the other half of the same switch and comes off in
    // the same change; with output: 'export' Next does not apply headers() to the
    // deployed files, so the header cannot live in next.config.mjs.
    robots: config.prelaunch ? { index: false, follow: false } : { index: true, follow: true },
  }
}
