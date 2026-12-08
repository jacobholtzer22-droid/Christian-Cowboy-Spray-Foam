import type { Metadata } from 'next'
import LeadView, { leadMeta } from '@/views/QuoteView'

export function generateMetadata(): Metadata {
  return leadMeta('quote', 'es')
}

export default function Page() {
  return <LeadView kind="quote" locale="es" />
}
