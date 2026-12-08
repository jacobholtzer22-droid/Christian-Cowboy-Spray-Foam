import type { Metadata } from 'next'
import ServiceView, { serviceMeta } from '@/views/ServiceView'
import { serviceParams } from '@/views/shared'

// No `dynamicParams = false` here: with output: 'export' the static build only
// ever serves these params anyway, and the flag makes `next dev` refuse the route.
export function generateStaticParams() {
  return serviceParams('en')
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return serviceMeta('en', params.slug)
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ServiceView locale="en" urlSlug={params.slug} />
}
