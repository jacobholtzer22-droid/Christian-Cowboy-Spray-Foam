import type { Metadata } from 'next'
import HowView, { howMeta } from '@/views/HowView'

export function generateMetadata(): Metadata {
  return howMeta('es')
}

export default function Page() {
  return <HowView locale="es" />
}
