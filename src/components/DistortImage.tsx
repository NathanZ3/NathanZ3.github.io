import { useLayoutEffect, useRef } from 'react'
import type { ImageKey } from '../data/projects'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { prefersReducedMotion, supportsWebGL } from '../lib/env'
import { intro } from '../lib/intro'
import { Picture, imageUrl } from './Picture'
import type { DistortController } from '../webgl/distortImage'

interface Props {
  image: ImageKey
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}

/**
 * Image avec effet WebGL (chargé à la demande). L'<img> reste dans le DOM pour
 * l'accessibilité, le SEO et comme repli (sans WebGL : révélation en clip-path).
 */
export function DistortImage({ image, alt, sizes, className = '', priority }: Props) {
  const wrap = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = wrap.current
    const img = el?.querySelector('img')
    if (!el || !img || prefersReducedMotion()) return

    let disposed = false
    let entered = false
    let ctrl: DistortController | null = null
    let unsubscribe = () => {}
    const useGL = supportsWebGL()

    const ctx = gsap.context(() => {
      if (!useGL) {
        gsap.fromTo(
          img,
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.5,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
        return
      }
      gsap.set(img, { autoAlpha: 0 })
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          unsubscribe = intro.whenOpen(() => {
            entered = true
            ctrl?.reveal()
          })
        },
      })
    }, el)

    // Canvas créé à chaque montage : un contexte WebGL détruit (loseContext) ne doit jamais être réutilisé.
    let cv: HTMLCanvasElement | null = null
    if (useGL) {
      cv = document.createElement('canvas')
      cv.setAttribute('aria-hidden', 'true')
      cv.className = 'pointer-events-none absolute inset-0 h-full w-full'
      el.appendChild(cv)
      const canvas = cv
      const target = Math.min(1600, el.offsetWidth * Math.min(window.devicePixelRatio || 1, 2))
      import('../webgl/distortImage')
        .then(({ createDistortImage }) => createDistortImage({ container: el, canvas, src: imageUrl(image, target) }))
        .then((c) => {
          if (disposed) return c.dispose()
          ctrl = c
          if (entered) c.reveal()
        })
        .catch(() => {
          if (disposed) return
          canvas.remove()
          gsap.to(img, { autoAlpha: 1, duration: 0.6 })
        })
    }

    return () => {
      disposed = true
      unsubscribe()
      ctx.revert()
      ctrl?.dispose()
      cv?.remove()
    }
  }, [image])

  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <Picture
        image={image}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover"
      />
    </div>
  )
}
