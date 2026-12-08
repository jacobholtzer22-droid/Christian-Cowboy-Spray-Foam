import type { Metadata } from 'next'
import LeadView, { leadMeta } from '@/views/QuoteView'

export function generateMetadata(): Metadata {
  return leadMeta('quote', 'en')
}

export default function Page() {
  return <LeadView kind="quote" locale="en" />
}
