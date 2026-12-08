'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Scroll reveal for every element marked data-reveal.
 *
 * Without JavaScript, or under prefers-reduced-motion, nothing is hidden: the
 * content is simply there. With JavaScript, an element that is already on screen
 * is left alone (so there is no flash of hidden-then-shown above the fold), and
 * an element below the fold is hidden and then revealed by an IntersectionObserver
 * as it scrolls in. Only transform and opacity change, so the layout never moves.
 *
 * Runs again on every route change, since the new page brings new elements.
 */
export default function RevealRoot() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.remove('reveal-hidden')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue
      el.classList.add('reveal-hidden')
      io.observe(el)
    }
    return () => io.disconnect()
  }, [pathname])

  return null
}
