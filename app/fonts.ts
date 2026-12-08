import { Barlow_Condensed, Hanken_Grotesk } from 'next/font/google'

/**
 * The two typefaces for this site, loaded through next/font so they are
 * self-hosted and subset at build time. This is the ONE file to edit to change
 * fonts: swap the imports and the two exports, keep the `variable` names, and
 * list only weights the family actually ships.
 *
 * A condensed sans for headings (it reads like the lettering on the truck) over
 * a clean grotesque for body text. latin-ext covers the Spanish accents.
 */
export const headingFont = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

export const bodyFont = Hanken_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})
