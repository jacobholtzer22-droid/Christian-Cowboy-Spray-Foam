'use client'

import { useEffect, useRef } from 'react'

/**
 * A number that counts up once when it scrolls into view. The final value is
 * the server-rendered text, so the page is correct without JavaScript and under
 * reduced motion. The value always comes from config, never from this file.
 * Width is reserved with `ch` units so the count never shifts the line.
 */
export default function CountUp({ to, className = '' }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 1100
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          el.textContent = String(Math.round(to * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        el.textContent = '0'
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`} style={{ minWidth: `${String(to).length}ch` }}>
      {to}
    </span>
  )
}
