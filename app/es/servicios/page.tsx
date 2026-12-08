import type { Metadata } from 'next'
import ServicesIndexView, { servicesMeta } from '@/views/ServicesIndexView'

export function generateMetadata(): Metadata {
  return servicesMeta('es')
}

export default function Page() {
  return <ServicesIndexView locale="es" />
}
