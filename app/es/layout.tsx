import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import AppShell from '@/components/AppShell'
import { rootMetadata } from '@/lib/root-metadata'
import { lightVars } from '@/lib/theme-vars'
import { bodyFont, headingFont } from '../fonts'
import '../globals.css'

export const metadata: Metadata = rootMetadata('es')

export default function SpanishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${headingFont.variable} ${bodyFont.variable}`} style={lightVars}>
      <head>
        {/* The same two-layer site tracking script as the English pages. */}
        <script defer src="https://www.alignandacquire.com/t/s/cowboysprayfoam-1792516209271.js"></script>
      </head>
      <body className="flex min-h-screen flex-col bg-bg pb-[4.5rem] text-ink xl:pb-0">
        <AppShell locale="es">{children}</AppShell>
      </body>
    </html>
  )
}
