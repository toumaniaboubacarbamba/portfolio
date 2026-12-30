'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export type GalleryItem = {
  id: string
  url: string
  alt: string
  caption?: string | null
  width: number
  height: number
}

export function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  const current = index !== null ? items[index] : null
  const hasMultiple = items.length > 1

  const close = () => {
    setIndex(null)
    requestAnimationFrame(() => lastTriggerRef.current?.focus())
  }

  useEffect(() => {
    if (index === null) return

    closeBtnRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIndex(null)
        requestAnimationFrame(() => lastTriggerRef.current?.focus())
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        setIndex((i) => (i === null ? 0 : (i + 1) % items.length))
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        setIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length))
      }
    }

    addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      removeEventListener('keydown', onKeyDown)
    }
  }, [index, items.length])

  if (items.length === 0) return null

  return (
    <>
      <div className="gallery">
        {items.map((item, i) => (
          <figure key={item.id}>
            <button
              type="button"
              className="gallery-trigger"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget
                setIndex(i)
              }}
              aria-label={`Agrandir : ${item.alt}`}
            >
              <Image
                src={item.url}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 800px) 100vw, 360px"
              />
            </button>
            {item.caption && <figcaption className="mono muted">{item.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {current && index !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span className="mono muted">
                {index + 1} / {items.length}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                className="lightbox-btn mono"
                onClick={close}
                aria-label="Fermer l’aperçu"
              >
                ✕ Fermer
              </button>
            </div>

            <div className="lightbox-stage">
              {hasMultiple && (
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  onClick={() => setIndex((index - 1 + items.length) % items.length)}
                  aria-label="Image précédente"
                >
                  ←
                </button>
              )}

              <Image
                className="lightbox-image"
                src={current.url}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="90vw"
                priority
              />

              {hasMultiple && (
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  onClick={() => setIndex((index + 1) % items.length)}
                  aria-label="Image suivante"
                >
                  →
                </button>
              )}
            </div>

            {current.caption && <p className="lightbox-caption mono muted">{current.caption}</p>}
          </div>
        </div>
      )}
    </>
  )
}
