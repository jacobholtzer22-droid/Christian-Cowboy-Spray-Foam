import type { Metadata } from 'next'
import ServiceAreasView, { serviceAreasMeta } from '@/views/ServiceAreasView'

export function generateMetadata(): Metadata {
  return serviceAreasMeta('es')
}

export default function Page() {
  return <ServiceAreasView locale="es" />
}
