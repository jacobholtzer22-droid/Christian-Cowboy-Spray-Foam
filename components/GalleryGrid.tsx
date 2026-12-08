'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface GalleryItem {
  name: string
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
}

export interface GalleryLabels {
  open: string
  close: string
  next: string
  prev: string
}

const btn =
  'inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-[background-color,transform] hover:bg-white/25 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'

/**
 * The thumbnails grid plus a lightbox built on a native <dialog>, so the
 * browser supplies the focus trap, the Escape key, the inert page behind it and
 * the backdrop. Arrow keys and the buttons step through the photos; a click on
 * the dark backdrop closes it. The lightbox is closed on every route change by
 * unmounting with the page.
 *
 * Without JavaScript the thumbnails are still plain images, just not enlargeable.
 */
export default function GalleryGrid({ items, labels }: { items: GalleryItem[]; labels: GalleryLabels }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [opener, setOpener] = useState<HTMLElement | null>(null)

  const open = (i: number, el: HTMLElement) => {
    setIndex(i)
    setOpener(el)
    dialog.current?.showModal()
  }
  const close = useCallback(() => dialog.current?.close(), [])
  const step = useCallback((d: number) => setIndex((i) => (i + d + items.length) % items.length), [items.length])

  // Return focus to the thumbnail that opened the lightbox.
  useEffect(() => {
    const el = dialog.current
    if (!el) return
    const onClose = () => opener?.focus()
    el.addEventListener('close', onClose)
    return () => el.removeEventListener('close', onClose)
  }, [opener])

  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
  }

  const current = items[index]

  return (
    <>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={item.name}
            data-reveal
            style={{ ['--reveal-delay' as string]: `${(i % 3) * 80}ms` }}
            className="zoom-img overflow-hidden rounded-card border border-line bg-surface"
          >
            <button
              type="button"
              aria-label={`${labels.open}: ${item.alt}`}
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            >
              <img
                src={item.src}
                srcSet={item.srcSet}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                width={item.width}
                height={item.height}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          // A click on the dialog box itself (the backdrop area) closes it.
          if (e.target === e.currentTarget) close()
        }}
        aria-label={current?.alt}
        className="lightbox m-auto max-h-[92vh] w-[min(94vw,1100px)] overflow-visible bg-transparent p-0 text-white"
      >
        {current && (
          <div className="relative">
            <img
              key={current.name}
              src={current.src}
              srcSet={current.srcSet}
              sizes="94vw"
              alt={current.alt}
              className="mx-auto max-h-[82vh] w-auto max-w-full rounded-card object-contain"
            />
            <p className="mt-3 text-center text-step--1 text-white/85">
              {index + 1} / {items.length}
            </p>
            <div className="absolute right-2 top-2">
              <button type="button" onClick={close} aria-label={labels.close} className={btn}>
                <span aria-hidden="true" className="text-2xl leading-none">
                  &times;
                </span>
              </button>
            </div>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={labels.prev}
                  className={`${btn} absolute left-2 top-1/2 -translate-y-1/2`}
                >
                  <span aria-hidden="true">&larr;</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={labels.next}
                  className={`${btn} absolute right-2 top-1/2 -translate-y-1/2`}
                >
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
