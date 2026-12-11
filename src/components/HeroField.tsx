import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion, supportsWebGL } from '../lib/env'
import { intro } from '../lib/intro'

/** Fond WebGL du hero (chargé à la demande, après l'intro, pour ne pas peser sur le premier affichage). */
export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !supportsWebGL()) return
    let disposed = false
    let cleanup = () => {}
    const unsubscribe = intro.whenOpen(() => {
      import('../webgl/heroField').then(({ createHeroField }) => {
        if (disposed) return
        cleanup = createHeroField(canvas, { animate: !prefersReducedMotion() })
        gsap.to(canvas, { autoAlpha: 1, duration: 1.2 })
      })
    })
    return () => {
      disposed = true
      unsubscribe()
      cleanup()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="hero-field pointer-events-none invisible absolute left-0 top-0 opacity-0"
    />
  )
}
