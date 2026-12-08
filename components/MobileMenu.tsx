'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { btnPrimary, focusable, inertProps } from '@/lib/ui'
import type { Locale } from '@/lib/i18n/locale'
import { ui } from '@/lib/i18n/strings'
import LangSwitch from './LangSwitch'
import type { NavEntry } from './nav-types'
import NavLink from './NavLink'

/**
 * Mobile navigation. Open state is React state, so the menu can be closed from
 * every direction: a route change, a click on any link, a press outside it, and
 * Escape. The panel animates opacity and transform only.
 */
export default function MobileMenu({
  items,
  locale,
  quote,
}: {
  items: NavEntry[]
  locale: Locale
  quote: { href: string; label: string }
}) {
  const t = ui(locale)
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    setExpanded(null)
  }

  useEffect(close, [pathname])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      toggle.current?.focus()
      close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="xl:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        onClick={() => (open ? close() : setOpen(true))}
        className={`flex h-11 w-11 items-center justify-center text-ink ${focusable}`}
      >
        <span className="sr-only">{open ? t.closeMenu : t.menu}</span>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16" className={`origin-center transition-transform duration-200 ${open ? 'translate-y-[5px] rotate-45' : ''}`} style={{ transformBox: 'fill-box' }} />
          <path d="M4 12h16" className={`transition-opacity duration-150 ${open ? 'opacity-0' : ''}`} />
          <path d="M4 17h16" className={`origin-center transition-transform duration-200 ${open ? '-translate-y-[5px] -rotate-45' : ''}`} style={{ transformBox: 'fill-box' }} />
        </svg>
      </button>
      <nav
        id="mobile-menu-panel"
        aria-label={locale === 'es' ? 'Menú móvil' : 'Mobile'}
        data-open={open}
        {...inertProps(!open)}
        className="panel-motion absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-auto border-b border-line bg-surface px-4 py-5 shadow-site"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href} className="border-b border-line last:border-b-0">
              <div className="flex items-center">
                <NavLink href={item.href} onClick={close} className="flex min-h-[48px] flex-1 items-center py-2 text-step-1 font-semibold">
                  {item.label}
                </NavLink>
                {item.children && (
                  <button
                    type="button"
                    aria-expanded={expanded === item.href}
                    aria-controls={`m-${item.href.replace(/\W+/g, '-')}`}
                    onClick={() => setExpanded(expanded === item.href ? null : item.href)}
                    className={`flex h-12 w-12 items-center justify-center text-ink-soft ${focusable}`}
                  >
                    <span className="sr-only">{item.label}</span>
                    <svg viewBox="0 0 24 24" className={`h-5 w-5 transition-transform duration-200 ${expanded === item.href ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                )}
              </div>
              {item.children && (
                <ul id={`m-${item.href.replace(/\W+/g, '-')}`} hidden={expanded !== item.href} className="pb-3 pl-4">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} onClick={close} className="flex min-h-[44px] items-center text-step-0 text-ink-soft hover:text-ink">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-4 grid gap-3">
          <Link href={quote.href} onClick={close} className={`${btnPrimary} w-full py-3`}>
            {quote.label}
          </Link>
          <LangSwitch locale={locale} onNavigate={close} className="justify-center" />
        </div>
      </nav>
    </div>
  )
}
