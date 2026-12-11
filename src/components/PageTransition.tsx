import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/env'
import { transition } from '../lib/transition'

/**
 * Rideau de transition entre les vues : un pan orange puis un pan encre montent,
 * le titre de la destination apparaît, puis tout repart vers le haut.
 * Uniquement des transforms (yPercent) → 60 fps.
 */
export function PageTransition() {
  const root = useRef<HTMLDivElement>(null)
  const accent = useRef<HTMLDivElement>(null)
  const ink = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(
    () =>
      transition.register({
        cover: (text) =>
          new Promise<void>((resolve) => {
            if (prefersReducedMotion()) return resolve()
            if (label.current) label.current.textContent = text ?? ''
            gsap
              .timeline({ onComplete: resolve })
              .set(root.current, { visibility: 'visible', pointerEvents: 'auto' })
              .fromTo(
                [accent.current, ink.current],
                { yPercent: 100 },
                { yPercent: 0, duration: 0.9, ease: 'expo.inOut', stagger: 0.09 },
              )
              .fromTo(label.current, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' }, '-=0.35')
          }),
        reveal: (onStart) =>
          new Promise<void>((resolve) => {
            if (prefersReducedMotion()) {
              onStart?.()
              return resolve()
            }
            gsap
              .timeline({
                onComplete: () => {
                  gsap.set(root.current, { visibility: 'hidden', pointerEvents: 'none' })
                  resolve()
                },
              })
              .to(label.current, { yPercent: -110, duration: 0.5, ease: 'expo.in' }, 0.1)
              .add(() => onStart?.(), 0.45)
              .to([ink.current, accent.current], { yPercent: -100, duration: 1, ease: 'expo.inOut', stagger: 0.08 }, 0.4)
          }),
      }),
    [],
  )

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[90]">
      <div ref={accent} className="absolute inset-0 bg-accent" />
      <div ref={ink} className="absolute inset-0 grid place-items-center bg-ink text-paper">
        <span className="block overflow-hidden px-[var(--gutter)] pb-[0.05em] text-center">
          <span ref={label} className="t-display block text-[clamp(3rem,11vw,11rem)]" />
        </span>
      </div>
    </div>
  )
}
