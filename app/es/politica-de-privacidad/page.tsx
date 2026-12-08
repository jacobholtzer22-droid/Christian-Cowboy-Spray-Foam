import type { Metadata } from 'next'
import PrivacyView, { privacyMeta } from '@/views/PrivacyView'

export function generateMetadata(): Metadata {
  return privacyMeta('es')
}

export default function Page() {
  return <PrivacyView locale="es" />
}
