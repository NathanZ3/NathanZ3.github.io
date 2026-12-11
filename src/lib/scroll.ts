import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { prefersReducedMotion } from './env'

/**
 * Smooth scroll inertiel (Lenis) piloté par le ticker GSAP :
 * une seule boucle requestAnimationFrame pour le scroll, ScrollTrigger et le WebGL.
 * Désactivé si l'utilisateur préfère réduire les animations (scroll natif).
 */
let lenis: Lenis | null = null
let raf: ((time: number) => void) | null = null

export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: false, autoRaf: false })
  lenis.on('scroll', ScrollTrigger.update)
  raf = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function destroySmoothScroll() {
  if (raf) gsap.ticker.remove(raf)
  lenis?.destroy()
  lenis = null
  raf = null
}

export const getLenis = () => lenis

/** Vitesse de scroll courante (px/frame), 0 sans Lenis. */
export const getScrollVelocity = () => lenis?.velocity ?? 0
export const getScrollDirection = () => lenis?.direction ?? 0

export function lockScroll() {
  if (lenis) lenis.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  document.documentElement.style.overflow = ''
  lenis?.start()
}

export function scrollToTarget(target: string | number | HTMLElement, immediate = false) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (el === null) return
  if (lenis) {
    // Un scroll demandé (lien du menu…) l'emporte sur un verrou en cours : Lenis.start() remettrait
    // sinon l'animation à zéro au moment où le menu se ferme.
    if (lenis.isStopped) unlockScroll()
    lenis.scrollTo(el, { immediate, force: true, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })
    return
  }
  const behavior: ScrollBehavior = immediate || prefersReducedMotion() ? 'auto' : 'smooth'
  if (typeof el === 'number') window.scrollTo({ top: el, behavior })
  else el.scrollIntoView({ behavior })
}
