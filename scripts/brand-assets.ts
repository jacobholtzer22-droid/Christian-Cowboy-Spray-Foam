/**
 * Builds the favicon, app icons and share image from the ONE real logo file.
 *
 *   npm run brand
 *
 * Reads theme.logo (set in theme.ts to a file under public/). If there is no
 * logo it writes nothing and says so: it never draws, redraws or crops a mark,
 * and a job photo is never used in its place.
 *
 * Output (public/brand/): favicon-32.png, icon-192.png, icon-512.png,
 * apple-touch-icon.png (180, on the page ground since iOS fills transparency
 * with black) and og-image.png (1200x630, logo centred on the page ground).
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import theme from '../theme'

const ROOT = process.cwd()

async function main() {
  if (!theme.logo) {
    console.log('Logo file not found, slots are wired. Set theme.logo in theme.ts, then run `npm run brand`.')
    return
  }
  const file = path.join(ROOT, 'public', theme.logo.src.replace(/^\//, ''))
  if (!fs.existsSync(file)) {
    console.error(`theme.logo points at ${theme.logo.src}, but ${file} does not exist.`)
    process.exit(1)
  }
  const ground = theme.palette.bg
  const out = path.join(ROOT, 'public', 'brand')
  fs.mkdirSync(out, { recursive: true })

  const fit = (size: number, pad: number, background: string | { r: number; g: number; b: number; alpha: number }) =>
    sharp(file)
      .resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background })
      .png()

  const clear = { r: 0, g: 0, b: 0, alpha: 0 }
  await fit(32, 1, clear).toFile(path.join(out, 'favicon-32.png'))
  await fit(192, 12, clear).toFile(path.join(out, 'icon-192.png'))
  await fit(512, 32, clear).toFile(path.join(out, 'icon-512.png'))
  await fit(180, 18, ground).toFile(path.join(out, 'apple-touch-icon.png'))

  const mark = await sharp(file)
    .resize(760, 380, { fit: 'contain', background: clear })
    .png()
    .toBuffer()
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: ground } })
    .composite([{ input: mark, gravity: 'centre' }])
    .png()
    .toFile(path.join(out, 'og-image.png'))
  console.log(`Wrote 5 files to public/brand/ from ${theme.logo.src}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
