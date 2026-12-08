import type { Metadata } from 'next'
import { config } from '@/lib/config'
import AreaView, { areaMeta } from '@/views/AreaView'

export function generateStaticParams() {
  return config.serviceAreas.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return areaMeta('en', params.slug)
}

export default function Page({ params }: { params: { slug: string } }) {
  return <AreaView locale="en" slug={params.slug} />
}
