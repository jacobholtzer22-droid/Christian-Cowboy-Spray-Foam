import type { Metadata } from 'next'
import FaqView, { faqMeta } from '@/views/FaqView'

export function generateMetadata(): Metadata {
  return faqMeta('en')
}

export default function Page() {
  return <FaqView locale="en" />
}
