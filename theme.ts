/**
 * Visual theme. With app/fonts.ts, the only place design decisions live. No
 * business facts belong here.
 *
 * This is a LIGHT site with dark bands. `palette` is the light ground used
 * everywhere; `dark` overrides the same tokens inside a section that opts in,
 * which today is the hero. Structure, type scale, spacing, radii and motion are
 * carried over unchanged from the build this design was ported from; only the
 * palette is this client's.
 *
 * Palette: the truck wrap's royal blue for headings and links, its burnt orange for
 * buttons, on a warm off-white ground. Solid colors only, no gradients.
 *
 * Token notes:
 * - components/ContactForm.tsx is sealed: it uses text-primary-dark for its
 *   success heading, text-primary for phone links, focus:border-primary,
 *   bg-accent / hover:bg-accent-dark with text-on-accent for its button, and
 *   text-accent-dark for error text. So `primary` is the emphasis color that
 *   must read as text, `primaryDark` is the strongest text color, and
 *   `accentDark` has to stay a fill that light text sits on (the button hover).
 * - `accent` is the rust and is only ever a fill or a border. `accentInk` is
 *   the accent color for TEXT. Both clear 4.5:1 where they are used: white on
 *   accent 4.93:1, accent as text on surface 4.93:1, on bg 4.61:1.
 * - The hero scrim is NOT here. It lives in lib/hero-scrim.ts, which is the one
 *   place it is defined, so the CSS the hero renders and the model verify
 *   check 19 measures cannot drift apart.
 */
export type HeroVariant = 'full-bleed' | 'split'

export interface Palette {
  /** Emphasis color: links, focus borders. Must read as text on `surface`. */
  primary: string
  /** Strongest text color. */
  primaryDark: string
  /** Focus ring tint. */
  primarySoft: string
  /** Burnt rust. Fills and borders only, never text. */
  accent: string
  /** Hover fill for accent buttons. Light text sits on it. */
  accentDark: string
  /** Accent color for text and icons. */
  accentInk: string
  /** Page ground. */
  bg: string
  /** Alternate section ground, one step from bg, for section rhythm. */
  bgAlt: string
  /** Cards, panels, form card. */
  surface: string
  /** Raised items on a surface. */
  surfaceRaised: string
  /** Headings and primary text. */
  ink: string
  /** Body text. */
  inkSoft: string
  /** Labels, secondary text. */
  muted: string
  line: string
  onPrimary: string
  onAccent: string
  /** Warm highlight. */
  warm: string
}

export interface Theme {
  palette: Palette
  /** Overrides applied inside a dark section. */
  dark: Palette
  /**
   * The 2px rule across the top of every section. A flat accent rather than a
   * gradient: this brand is solid colors only, and the mechanism is kept so the
   * section rhythm is identical to the build this was ported from.
   */
  spectrum: string
  darkSpectrum: string
  /** Soft tint behind interior page headers. */
  pageGlow: string
  darkPageGlow: string
  /** Overlay on the comparison stage. Not the hero: see lib/hero-scrim.ts. */
  stageScrim: string
  heroVariant: HeroVariant
  /** Inputs, form card, and compact buttons, in rem. Read by the sealed form as var(--radius). */
  radius: number
  /** Cards and images, in rem. */
  radiusCard: number
  /** Large panels, in rem. */
  radiusPanel: number
  shadow: string
  darkShadow: string
  /** Lift under primary calls to action. */
  shadowGlow: string
  darkShadowGlow: string
  /**
   * Header mark. null renders the wordmark from config.displayName. Set src and
   * alt to swap in a logo file under /public with no component change.
   */
  logo: { src: string; alt: string } | null
}

const theme: Theme = {
  // Taken from the client's own truck wrap: a royal blue hat mark and a burnt
  // orange wordmark. Blue carries headings and links, orange carries buttons.
  palette: {
    primary: '#1B4A8A',
    primaryDark: '#0F2747',
    primarySoft: '#E4ECF7',
    accent: '#C2551A',
    accentDark: '#9A4112',
    accentInk: '#B34A12',
    bg: '#FBF8F3',
    bgAlt: '#F1ECE3',
    surface: '#FFFFFF',
    surfaceRaised: '#EAF0F8',
    ink: '#0F1F36',
    inkSoft: '#3D4B5E',
    muted: '#5E6B7C',
    line: '#DDD8CE',
    onPrimary: '#F7F9FC',
    onAccent: '#FFFFFF',
    warm: '#8A4A1E',
  },
  dark: {
    primary: '#7FB0EE',
    primaryDark: '#F7F9FC',
    primarySoft: '#1D3557',
    accent: '#C2551A',
    accentDark: '#9A4112',
    accentInk: '#F2995B',
    bg: '#0C1B33',
    bgAlt: '#10223F',
    surface: '#14294A',
    surfaceRaised: '#1D3557',
    ink: '#F7F9FC',
    inkSoft: '#D3DCE8',
    muted: '#9DB0C8',
    line: 'rgba(247, 249, 252, 0.16)',
    onPrimary: '#0C1B33',
    onAccent: '#FFFFFF',
    warm: '#F0B98A',
  },
  spectrum: 'linear-gradient(90deg, #C2551A 0%, #C2551A 100%)',
  // The lighter orange, not the light-mode accent: this one paints highlighted
  // words and section rules inside dark bands, where #C2551A is too dark to read.
  darkSpectrum: 'linear-gradient(90deg, #F2995B 0%, #F2995B 100%)',
  pageGlow: 'radial-gradient(ellipse at top, rgba(27, 74, 138, 0.09), transparent 60%)',
  darkPageGlow: 'radial-gradient(ellipse at top, rgba(127, 176, 238, 0.12), transparent 60%)',
  stageScrim:
    'linear-gradient(90deg, rgba(12, 27, 51, 0.9) 0%, rgba(12, 27, 51, 0.5) 34%, rgba(12, 27, 51, 0) 62%), linear-gradient(0deg, rgba(12, 27, 51, 0.75) 0%, rgba(12, 27, 51, 0) 42%)',
  heroVariant: 'full-bleed',
  radius: 0.5,
  radiusCard: 0.875,
  radiusPanel: 1.25,
  shadow: '0 12px 32px -14px rgb(15 39 71 / 0.22)',
  darkShadow: '0 10px 30px -10px rgb(0 0 0 / 0.5)',
  shadowGlow: '0 10px 24px -12px rgb(15 39 71 / 0.35)',
  darkShadowGlow: '0 10px 30px -12px rgb(0 0 0 / 0.55)',
  /**
   * The client logo. null = no logo file exists in the repo, so every slot
   * (header, hero, footer, favicon, OG image, divider, CTA band, mobile bar)
   * falls back to the wordmark. Set { src, alt } here and run
   * `npm run brand-assets`; nothing else needs to change. Do not draw one.
   */
  logo: null,
}

export default theme
