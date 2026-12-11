import { useEffect, useLayoutEffect, useRef } from 'react'
import type { ProjectImage } from '../data/projects'
import { gsap } from '../lib/gsap'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/env'
import { Picture } from './Picture'
import { Arrow } from './ui'

/** Visionneuse plein écran (dialog modal) : ← / → pour naviguer, Échap pour fermer, focus restauré. */
export function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: ProjectImage[]
  index: number
  onChange: (i: number) => void
  onClose: () => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const image = images[index]
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    lockScroll()
    closeBtn.current?.focus()
    const fade = prefersReducedMotion() ? null : gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
    return () => {
      fade?.revert()
      unlockScroll()
      opener?.focus()
    }
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const tween = gsap.fromTo(
      media.current,
      { autoAlpha: 0, scale: 0.97 },
      { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out' },
    )
    return () => {
      tween.revert()
    }
  }, [index])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && root.current) {
        const f = [...root.current.querySelectorAll<HTMLElement>('button')]
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault()
          f[f.length - 1].focus()
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Galerie du projet"
      data-lenis-prevent
      className="fixed inset-0 z-[95] flex flex-col bg-ink/95 text-paper backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="gutter flex h-[var(--header-h)] items-center justify-between">
        <p className="t-label" aria-live="polite">
          {index + 1} / {images.length}
        </p>
        <button ref={closeBtn} type="button" onClick={onClose} className="pill">
          Fermer <span aria-hidden="true">✕</span>
        </button>
      </div>
      <div
        className="gutter flex min-h-0 flex-1 items-center justify-center"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div ref={media} className="max-h-full">
          <Picture
            image={image.src}
            alt={image.alt}
            sizes="90vw"
            priority
            imgClassName="mx-auto max-h-[calc(100svh-12rem)] w-auto max-w-full object-contain"
          />
        </div>
      </div>
      <div className="gutter flex items-center justify-between gap-6 py-5">
        <button type="button" onClick={prev} className="pill" aria-label="Image précédente">
          <Arrow dir="w" />
        </button>
        <p className="t-label line-clamp-2 max-w-[60ch] text-center text-mute-ink">{image.alt}</p>
        <button type="button" onClick={next} className="pill" aria-label="Image suivante">
          <Arrow dir="e" />
        </button>
      </div>
    </div>
  )
}
