import type { Metadata } from 'next'
import FaqView, { faqMeta } from '@/views/FaqView'

export function generateMetadata(): Metadata {
  return faqMeta('es')
}

export default function Page() {
  return <FaqView locale="es" />
}
