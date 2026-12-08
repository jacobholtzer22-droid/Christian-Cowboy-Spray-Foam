// Writes a branded out/404.html after `next build`.
//
// Why this exists: the site has two root layouts (app/(en) and app/es) so each
// language gets its own <html lang>. Next cannot build a root-level not-found
// page with two root layouts, so on a static export it falls back to its stock
// unstyled "404 This page could not be found" file. This replaces that file with
// a page in the site's own look, in both languages, reusing the real stylesheet
// and <html> classes and style from the built homepage so it cannot drift.
// It only writes out/404.html. Nothing else is touched.
import fs from 'node:fs'
import path from 'node:path'

const out = path.join(process.cwd(), 'out')
const home = path.join(out, 'index.html')
if (!fs.existsSync(home)) {
  console.error('postbuild-404: out/index.html is missing; run next build first.')
  process.exit(1)
}
const html = fs.readFileSync(home, 'utf8')
const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1])
const htmlTag = html.match(/<html([^>]*)>/)?.[1] ?? ' lang="en"'
const bodyClass = html.match(/<body class="([^"]*)"/)?.[1] ?? ''
const name = html.match(/<meta property="og:site_name" content="([^"]*)"/)?.[1] ?? 'Cowboy Spray Foam'

const btn =
  'inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-[background-color,transform] active:translate-y-px'
const page = `<!DOCTYPE html><html${htmlTag}><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>${css
  .map((href) => `<link rel="stylesheet" href="${href}"/>`)
  .join('')}<meta name="robots" content="noindex, nofollow"/><title>Page Not Found | ${name}</title></head><body class="${bodyClass}"><main id="main" class="flex-1"><section class="mx-auto max-w-page px-4 py-24 text-center sm:px-6"><h1 class="font-heading text-page font-bold text-ink">Page not found</h1><p class="mx-auto mt-4 max-w-measure text-ink-soft">That page does not exist. Head back to the homepage or get in touch.</p><div class="mt-8 flex flex-wrap justify-center gap-4"><a href="/" class="${btn} bg-accent text-on-accent shadow-glow hover:bg-accent-dark">Home</a><a href="/contact" class="${btn} border border-line bg-surface text-ink hover:bg-surface-raised">Contact</a></div><p lang="es" class="mx-auto mt-10 max-w-measure text-ink-soft">Esa p&aacute;gina no existe. <a href="/es" class="text-accent-ink underline underline-offset-4">Volver al inicio</a> o <a href="/es/contacto" class="text-accent-ink underline underline-offset-4">contactarnos</a>.</p></section></main></body></html>`
fs.writeFileSync(path.join(out, '404.html'), page)
console.log('postbuild-404: wrote out/404.html')
