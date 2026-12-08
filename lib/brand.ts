import type { Metadata } from 'next'
import theme from '../theme'

/**
 * Favicon, app icon and share-image wiring, all conditional on theme.logo.
 *
 * With no logo file in the repo this returns nothing, and the site keeps the
 * icon it already had (none) and the hero photo as its share image. When a
 * client logo is dropped in and theme.logo is set, run `npm run brand` once: it
 * writes the files below from that one logo, and this module starts pointing at
 * them. Nothing here draws or crops a mark.
 */
export const BRAND_FILES = {
  favicon: '/brand/favicon-32.png',
  icon192: '/brand/icon-192.png',
  icon512: '/brand/icon-512.png',
  apple: '/brand/apple-touch-icon.png',
  og: '/brand/og-image.png',
} as const

export const OG_SIZE = { width: 1200, height: 630 } as const

export function brandIcons(): Metadata['icons'] | undefined {
  if (!theme.logo) return undefined
  return {
    icon: [
      { url: BRAND_FILES.favicon, sizes: '32x32', type: 'image/png' },
      { url: BRAND_FILES.icon192, sizes: '192x192', type: 'image/png' },
      { url: BRAND_FILES.icon512, sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: BRAND_FILES.apple, sizes: '180x180', type: 'image/png' }],
  }
}

/** The branded share image, or null so callers fall back to the hero photo. */
export function brandOgImage(): { url: string; width: number; height: number; alt: string } | null {
  if (!theme.logo) return null
  return { url: BRAND_FILES.og, ...OG_SIZE, alt: theme.logo.alt }
}
