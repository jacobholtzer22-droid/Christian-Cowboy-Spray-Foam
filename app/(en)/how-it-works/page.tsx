import type { Metadata } from 'next'
import HowView, { howMeta } from '@/views/HowView'

export function generateMetadata(): Metadata {
  return howMeta('en')
}

export default function Page() {
  return <HowView locale="en" />
}
