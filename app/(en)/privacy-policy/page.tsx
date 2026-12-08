import type { Metadata } from 'next'
import PrivacyView, { privacyMeta } from '@/views/PrivacyView'

export function generateMetadata(): Metadata {
  return privacyMeta('en')
}

export default function Page() {
  return <PrivacyView locale="en" />
}
