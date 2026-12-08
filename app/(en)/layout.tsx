import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import AppShell from '@/components/AppShell'
import { rootMetadata } from '@/lib/root-metadata'
import { lightVars } from '@/lib/theme-vars'
import { bodyFont, headingFont } from '../fonts'
import '../globals.css'

export const metadata: Metadata = rootMetadata('en')

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} style={lightVars}>
      <head>
        <script defer src="https://www.alignandacquire.com/t/s/cowboysprayfoam-1792516209271.js"></script>
      </head>
      <body className="flex min-h-screen flex-col bg-bg pb-[4.5rem] text-ink xl:pb-0">
        <AppShell locale="en">{children}</AppShell>
      </body>
    </html>
  )
}
