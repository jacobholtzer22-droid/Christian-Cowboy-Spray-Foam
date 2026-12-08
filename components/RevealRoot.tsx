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
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    // No observer support: nothing is ever hidden, so nothing can stay hidden.
    if (typeof IntersectionObserver === 'undefined') {
      for (const el of targets) el.classList.remove('reveal-hidden')
      return
    }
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

    // Safety net: if the observer never fires for an element (jump to an anchor,
    // very fast scroll), reveal everything still hidden at or above the viewport bottom.
    const revealStragglers = () => {
      for (const el of targets) {
        if (!el.classList.contains('reveal-hidden')) continue
        if (el.getBoundingClientRect().top <= window.innerHeight) {
          el.classList.remove('reveal-hidden')
          io.unobserve(el)
        }
      }
    }
    const timer = window.setTimeout(revealStragglers, 2500)
    window.addEventListener('hashchange', revealStragglers)
    // Scrolling also settles after a jump, so run once more shortly after scroll stops.
    let scrollTimer: number | undefined
    const onScroll = () => {
      window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(revealStragglers, 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
      window.clearTimeout(scrollTimer)
      window.removeEventListener('hashchange', revealStragglers)
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  return null
}
