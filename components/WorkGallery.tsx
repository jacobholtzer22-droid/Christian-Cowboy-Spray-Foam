import { config } from '@/lib/config'
import type { Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import { getImage } from '@/lib/images'
import GalleryGrid, { type GalleryItem } from './GalleryGrid'
import Section, { type SectionTone } from './Section'

/**
 * Finished jobs from config.images.gallery. Renders nothing when the list is
 * empty, so a client with no photographs of their own never gets an empty band.
 *
 * This band is only ever the client's own photographs. Licensed stock belongs
 * on a service page explaining a material, never in a grid that a visitor will
 * read as "work this company did".
 *
 * The frames are a fixed 4:3 so a mixed set of phone photographs, some tall and
 * some wide, lines up instead of stepping up and down the grid. Each photo opens
 * larger in a lightbox (see GalleryGrid).
 */
export default function WorkGallery({
  tone = 'base',
  heading,
  intro,
  locale = 'en',
}: {
  tone?: SectionTone
  heading?: string
  intro?: string
  locale?: Locale
} = {}) {
  const t = ui(locale)
  const names = config.images.gallery
  if (names.length === 0) return null
  const items: GalleryItem[] = names.map((name) => {
    const img = getImage(name, locale)
    return { name, src: img.src, srcSet: img.srcSet, width: img.width, height: img.height, alt: img.alt }
  })
  return (
    <Section tone={tone} labelledBy="work-heading">
      <div data-reveal className="max-w-measure">
        <h2 id="work-heading" className="font-heading text-section font-bold text-ink">
          {heading ?? t.recentWork}
        </h2>
        {intro && <p className="mt-3 text-step-1 text-ink-soft">{intro}</p>}
      </div>
      <GalleryGrid
        items={items}
        labels={{ open: t.openPhoto, close: t.closePhoto, next: t.nextPhoto, prev: t.prevPhoto }}
      />
    </Section>
  )
}
