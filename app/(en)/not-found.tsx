import type { Metadata } from 'next'
import { config } from '@/lib/config'
import NotFoundView from '@/views/NotFoundView'

export const metadata: Metadata = {
  title: { absolute: `Page Not Found | ${config.displayName}` },
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return <NotFoundView locale="en" />
}
