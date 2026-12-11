import { useEffect, useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger, SplitText } from './gsap'
import { prefersReducedMotion } from './env'
import { intro } from './intro'

export const DEFAULT_TITLE = 'Nathan Trichet — Gestionnaire IML · Portfolio'
export const DEFAULT_DESCRIPTION =
  'Portfolio de Nathan Trichet, gestionnaire IML au service informatique de la CPAM de la Somme (Amiens). Diplômé d’un BTS SIO option SLAM, passionné par les nouvelles technologies, la cybersécurité et l’IA.'

export function useDocumentMeta(title: string, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

/**
 * Animations déclaratives, pilotées par attributs data-* dans le scope donné :
 *  - data-split="lines|words|chars" : révélation du texte (SplitText, masques)
 *  - data-fill                       : mots qui s'allument au fil du scroll
 *  - data-reveal="up"                : fondu + montée
 *  - data-reveal="stagger"           : idem, en cascade sur les enfants
 *  - data-reveal="line"              : filet qui se dessine
 *  - data-reveal="clip"              : image révélée en clip-path + dézoom
 *  - data-parallax="10"              : parallaxe verticale (en % de la hauteur)
 * Tout est désactivé si prefers-reduced-motion.
 */
/** Gris de départ du manifeste : #64625b sur #0d0d0b = 3,2:1 (texte large). */
const FILL_START = '#64625b'

/**
 * SplitText découpe le texte en dizaines de <div> : un titre (h1…h6) peut porter l'aria-label
 * qui restitue le texte d'un bloc ; un <span>/<p> ne le peut pas (ARIA l'interdit) — son parent
 * doit alors fournir le nom accessible (ex. aria-label sur le <h1> du hero).
 */
const splitAria = (el: HTMLElement) => (/^H[1-6]$/.test(el.tagName) ? 'auto' : 'hidden')

export function useScrollAnimations(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(scope.current)

      q('[data-split]').forEach((el: HTMLElement) => {
        const kind = (el.dataset.split || 'lines') as 'lines' | 'words' | 'chars'
        SplitText.create(el, {
          type: kind === 'lines' ? 'lines' : `${kind},lines`,
          mask: 'lines',
          linesClass: 'split-line',
          aria: splitAria(el),
          autoSplit: true,
          onSplit(self) {
            const targets = kind === 'chars' ? self.chars : kind === 'words' ? self.words : self.lines
            return gsap.from(targets, {
              yPercent: 115,
              duration: kind === 'chars' ? 1.2 : 1.3,
              ease: 'expo.out',
              stagger: kind === 'chars' ? 0.028 : 0.09,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            })
          },
        })
      })

      // Mots qui s'allument : on interpole la couleur (repaint seul, pas de layout) depuis un gris
      // qui garde un contraste ≥ 3:1 sur l'encre — une opacité basse rendrait le texte illisible.
      q('[data-fill]').forEach((el: HTMLElement) => {
        SplitText.create(el, {
          type: 'words',
          aria: 'none',
          autoSplit: true,
          onSplit(self) {
            const finals = self.words.map((w) => getComputedStyle(w).color)
            return gsap.fromTo(
              self.words,
              { color: FILL_START },
              {
                color: (i: number) => finals[i],
                ease: 'none',
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 52%', scrub: 0.6 },
              },
            )
          },
        })
      })

      q('[data-reveal="up"]').forEach((el: HTMLElement) => {
        gsap.from(el, {
          y: 56,
          autoAlpha: 0,
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })

      q('[data-reveal="stagger"]').forEach((el: HTMLElement) => {
        gsap.from(el.children, {
          y: 48,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      q('[data-reveal="line"]').forEach((el: HTMLElement) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        })
      })

      q('[data-reveal="clip"]').forEach((el: HTMLElement) => {
        const inner = el.firstElementChild
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        tl.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' },
        )
        if (inner) tl.from(inner, { scale: 1.3, duration: 1.8, ease: 'expo.out' }, 0.15)
      })

      q('[data-parallax]').forEach((el: HTMLElement) => {
        const amount = Number(el.dataset.parallax) || 10
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    }, scope)

    // Les polices et images peuvent décaler les positions : on recalcule une fois prêtes.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * Entrée de page (après préchargeur / rideau) :
 *  - data-intro-chars : titre révélé lettre par lettre
 *  - data-intro-fade  : éléments qui montent en fondu
 */
export function usePageIntro(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return
    let unsubscribe = () => {}
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(scope.current)
      const splits = q('[data-intro-chars]').map((el: HTMLElement) =>
        SplitText.create(el, { type: 'chars,lines', mask: 'lines', linesClass: 'split-line', aria: splitAria(el) }),
      )
      const chars = splits.flatMap((s: SplitText) => s.chars)
      const fades = q('[data-intro-fade]')
      gsap.set(chars, { yPercent: 115 })
      gsap.set(fades, { autoAlpha: 0, y: 32 })
      const tl = gsap
        .timeline({ paused: true })
        .to(chars, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.03 })
        .to(fades, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08 }, 0.25)
      unsubscribe = intro.whenOpen(() => tl.play())
    }, scope)
    return () => {
      unsubscribe()
      ctx.revert()
    }
  }, [scope])
}
