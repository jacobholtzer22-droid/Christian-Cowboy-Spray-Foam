'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { focusRing, inertProps, linkQuiet } from '@/lib/ui'
import type { NavEntry } from './nav-types'
import NavLink, { isCurrent } from './NavLink'

/**
 * Desktop navigation. Services and Service Areas open a dropdown from a button.
 *
 * The dropdowns are state, never CSS hover or focus-within, so each one closes
 * on every way out: a route change (pathname effect), a click on any of its
 * links, a pointer press anywhere outside, and Escape (which also returns focus
 * to its button). Opening one closes the other.
 */
export default function Nav({ items, label }: { items: NavEntry[]; label: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  const root = useRef<HTMLElement>(null)
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => setOpen(null), [pathname])

  useEffect(() => {
    if (open === null) return
    const onPointerDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      buttons.current[open]?.focus()
      setOpen(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <nav ref={root} aria-label={label} className="hidden items-center gap-0.5 whitespace-nowrap xl:flex 2xl:gap-1">
      {items.map((item) => {
        if (!item.children) {
          return (
            <NavLink key={item.href} href={item.href} className="px-2.5 py-2 text-step--1 font-semibold 2xl:px-3">
              {item.label}
            </NavLink>
          )
        }
        const isOpen = open === item.href
        const current = isCurrent(pathname, item.href)
        const panelId = `nav-panel-${item.href.replace(/\W+/g, '-')}`
        return (
          <div key={item.href} className="relative flex items-center">
            <NavLink href={item.href} onClick={() => setOpen(null)} className="py-2 pl-2.5 pr-1 text-step--1 font-semibold 2xl:pl-3">
              {item.label}
            </NavLink>
            <button
              ref={(el) => {
                buttons.current[item.href] = el
              }}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              aria-label={item.label}
              onClick={() => setOpen(isOpen ? null : item.href)}
              className={`flex h-9 w-7 items-center justify-center rounded-site text-ink-soft transition-colors hover:text-ink ${current ? 'text-ink' : ''} ${focusRing}`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div
              id={panelId}
              data-open={isOpen}
              {...inertProps(!isOpen)}
              className="panel-motion absolute left-0 top-full z-50 mt-2 w-72 rounded-card border border-line bg-surface p-2 shadow-site"
            >
              <ul className="max-h-[70vh] overflow-auto">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={() => setOpen(null)}
                      className={`${linkQuiet} flex min-h-[40px] items-center px-3 py-2 text-step--1 hover:bg-surface-raised`}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {item.allLabel && (
                <Link
                  href={item.href}
                  onClick={() => setOpen(null)}
                  className="mt-1 flex min-h-[40px] items-center border-t border-line px-3 pt-2 text-step--1 font-semibold text-accent-ink hover:text-ink"
                >
                  {item.allLabel} <span aria-hidden="true">&nbsp;&rarr;</span>
                </Link>
              )}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
