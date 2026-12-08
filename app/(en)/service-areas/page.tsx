import type { Metadata } from 'next'
import ServiceAreasView, { serviceAreasMeta } from '@/views/ServiceAreasView'

export function generateMetadata(): Metadata {
  return serviceAreasMeta('en')
}

export default function Page() {
  return <ServiceAreasView locale="en" />
}
