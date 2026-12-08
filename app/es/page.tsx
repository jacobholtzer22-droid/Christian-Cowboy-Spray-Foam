import type { Metadata } from 'next'
import HomeView, { homeMeta } from '@/views/HomeView'

export function generateMetadata(): Metadata {
  return homeMeta('es')
}

export default function Page() {
  return <HomeView locale="es" />
}
