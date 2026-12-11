import { useLayoutEffect } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/env'
import { intro } from '../lib/intro'
import { lockScroll, unlockScroll } from '../lib/scroll'

const SEEN_KEY = 'nt-seen'

/**
 * Pilote le préchargeur déjà peint en HTML statique (#preloader dans index.html) :
 * compteur 000 → 100 synchronisé sur le chargement des polices, pixels qui s'allument,
 * puis le panneau remonte et le hero apparaît dessous. Plus court au rechargement.
 */
export function Preloader() {
  useLayoutEffect(() => {
    const el = document.getElementById('preloader')
    if (!el || prefersReducedMotion()) {
      el?.remove()
      intro.open()
      return
    }

    el.style.animation = 'none'
    window.scrollTo(0, 0)
    lockScroll()

    const num = el.querySelector<HTMLElement>('#pl-num')
    const pixels = Array.from(el.querySelectorAll<HTMLElement>('.pl-pixels i'))
    const seen = sessionStorage.getItem(SEEN_KEY) === '1'
    const counter = { value: 0 }
    const render = () => {
      const v = Math.round(counter.value)
      if (num) num.textContent = String(v).padStart(3, '0')
      pixels.forEach((p, i) => p.classList.toggle('on', v >= ((i + 1) / pixels.length) * 100))
    }

    let cancelled = false
    let exit: gsap.core.Timeline | null = null
    const count = gsap.to(counter, { value: 84, duration: seen ? 0.5 : 1.5, ease: 'power2.inOut', onUpdate: render })
    const fonts = document.fonts?.ready ?? Promise.resolve()

    Promise.all([fonts, count.then()]).then(() => {
      if (cancelled) return
      exit = gsap
        .timeline({
          onComplete: () => {
            el.remove()
            unlockScroll()
            sessionStorage.setItem(SEEN_KEY, '1')
          },
        })
        .to(counter, { value: 100, duration: 0.45, ease: 'power2.out', onUpdate: render })
        .to(num, { yPercent: -105, duration: 0.7, ease: 'expo.in' }, '+=0.1')
        .to(el.querySelectorAll('.pl-top, .pl-meta'), { autoAlpha: 0, duration: 0.4 }, '<')
        .to(el, { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, '-=0.15')
        .to(el.querySelector('.pl-inner'), { yPercent: 45, duration: 1.15, ease: 'expo.inOut' }, '<')
        .add(() => intro.open(), '-=0.8')
    })

    return () => {
      cancelled = true
      count.kill()
      exit?.kill()
    }
  }, [])

  return null
}
