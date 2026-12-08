import type { Metadata } from 'next'
import HomeView, { homeMeta } from '@/views/HomeView'

export function generateMetadata(): Metadata {
  return homeMeta('en')
}

export default function Page() {
  return <HomeView locale="en" />
}
