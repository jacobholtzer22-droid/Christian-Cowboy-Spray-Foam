import type { Metadata } from 'next'
import LeadView, { leadMeta } from '@/views/QuoteView'

export function generateMetadata(): Metadata {
  return leadMeta('contact', 'en')
}

export default function Page() {
  return <LeadView kind="contact" locale="en" />
}
