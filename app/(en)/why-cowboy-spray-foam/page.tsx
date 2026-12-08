import type { Metadata } from 'next'
import WhyView, { whyMeta } from '@/views/WhyView'

export function generateMetadata(): Metadata {
  return whyMeta('en')
}

export default function Page() {
  return <WhyView locale="en" />
}
