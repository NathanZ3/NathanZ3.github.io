import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { hasFinePointer, prefersReducedMotion } from '../lib/env'

/**
 * Curseur custom (souris uniquement) : point + anneau en mix-blend difference,
 * disque orange avec libellé sur les éléments [data-cursor="view"][data-cursor-label].
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion() || !dot.current || !ring.current || !fill.current) return
    const root = document.documentElement
    root.classList.add('has-cursor')

    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const fillX = gsap.quickTo(fill.current, 'x', { duration: 0.6, ease: 'power3' })
    const fillY = gsap.quickTo(fill.current, 'y', { duration: 0.6, ease: 'power3' })

    let shown = false
    let state = 'default'

    const setState = (next: string, text = '') => {
      if (next === state) return
      state = next
      if (label.current) label.current.textContent = text
      gsap.to(fill.current, { scale: next === 'view' ? 1 : 0, duration: 0.6, ease: 'expo.out', overwrite: 'auto' })
      gsap.to(ring.current, {
        scale: next === 'link' ? 1.7 : next === 'view' ? 0 : 1,
        opacity: next === 'view' ? 0 : next === 'link' ? 1 : 0.5,
        duration: 0.5,
        ease: 'expo.out',
        overwrite: 'auto',
      })
      gsap.to(dot.current, { scale: next === 'default' ? 1 : 0, duration: 0.4, ease: 'expo.out', overwrite: 'auto' })
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (!shown) {
        shown = true
        gsap.set([dot.current, ring.current, fill.current], { x: e.clientX, y: e.clientY })
        gsap.set(fill.current, { scale: 0, opacity: 1 })
        gsap.to(dot.current, { opacity: 1, duration: 0.3 })
        gsap.to(ring.current, { opacity: 0.5, duration: 0.3 })
      }
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
      fillX(e.clientX)
      fillY(e.clientY)
    }

    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element).closest<HTMLElement>('[data-cursor], a, button, [role="button"]')
      if (!target) return setState('default')
      const mode = target.dataset.cursor
      if (mode === 'view') return setState('view', target.dataset.cursorLabel ?? 'Voir')
      if (mode === 'hide') return setState('hide')
      setState('link')
    }

    const onLeaveWindow = () => {
      shown = false
      gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 })
      gsap.to(fill.current, { scale: 0, duration: 0.3 })
      state = 'default'
    }
    const onDown = () => gsap.to(ring.current, { scale: 0.75, duration: 0.25, ease: 'power3.out' })
    const onUp = () => gsap.to(ring.current, { scale: state === 'link' ? 1.7 : 1, duration: 0.5, ease: 'expo.out' })

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeaveWindow)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={fill} className="cursor-fill">
        <span ref={label} className="t-label" />
      </div>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  )
}
