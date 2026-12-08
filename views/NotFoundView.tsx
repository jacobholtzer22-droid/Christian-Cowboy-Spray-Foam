import Link from 'next/link'
import { pagePath, type Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import { btnOutline, btnPrimary } from '@/lib/ui'

export default function NotFoundView({ locale }: { locale: Locale }) {
  const t = ui(locale).notFound
  return (
    <section className="mx-auto max-w-page px-4 py-24 text-center sm:px-6">
      <h1 className="font-heading text-page font-bold text-ink">{t.title}</h1>
      <p className="mx-auto mt-4 max-w-measure text-ink-soft">{t.body}</p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href={pagePath(locale, 'home')} className={`${btnPrimary} px-6 py-3`}>
          {t.home}
        </Link>
        <Link href={pagePath(locale, 'contact')} className={`${btnOutline} px-6 py-3`}>
          {t.contact}
        </Link>
      </div>
    </section>
  )
}
