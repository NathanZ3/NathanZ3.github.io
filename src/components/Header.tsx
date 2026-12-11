import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/env'
import { intro } from '../lib/intro'
import { Link } from '../lib/router'
import { site } from '../data/content'
import { LocalTime } from './LocalTime'
import { Roll } from './ui'

/** En-tête fixe en mix-blend « difference » : lisible sur l'encre comme sur le papier. Se cache au scroll. */
export function Header({ menuOpen, onToggleMenu }: { menuOpen: boolean; onToggleMenu: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const openRef = useRef(menuOpen)
  openRef.current = menuOpen

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let unsubscribe = () => {}
    const ctx = gsap.context(() => {
      gsap.set(el, { autoAlpha: 0, yPercent: -60 })
      unsubscribe = intro.whenOpen(() =>
        gsap.to(el, { autoAlpha: 1, yPercent: 0, duration: 1.2, ease: 'expo.out', delay: 0.35 }),
      )
      ScrollTrigger.create({
        start: 'top -240',
        onUpdate: (self) => {
          const hide = self.direction === 1 && !openRef.current
          gsap.to(el, { yPercent: hide ? -110 : 0, duration: 0.7, ease: 'expo.out', overwrite: 'auto' })
        },
        onLeaveBack: () => gsap.to(el, { yPercent: 0, duration: 0.7, ease: 'expo.out', overwrite: 'auto' }),
      })
    }, el)
    return () => {
      unsubscribe()
      ctx.revert()
    }
  }, [])

  useLayoutEffect(() => {
    if (menuOpen && ref.current) gsap.to(ref.current, { yPercent: 0, duration: 0.5, ease: 'expo.out', overwrite: 'auto' })
  }, [menuOpen])

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-50 text-paper mix-blend-difference">
      <div className="gutter flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link to="/" label="Accueil" className="flex items-baseline gap-1 text-[0.95rem] font-bold tracking-tight">
          <Roll>{site.fullName}</Roll>
          <sup className="t-label">©</sup>
        </Link>
        <p className="t-label hidden lg:block">
          {site.role} — {site.employer}
        </p>
        <div className="flex items-center gap-8">
          <LocalTime className="t-label hidden md:inline" />
          <button
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="menu"
            className="t-label group flex items-center gap-3 py-2"
          >
            <Roll>{menuOpen ? 'Fermer' : 'Menu'}</Roll>
            <span aria-hidden="true" className="relative block h-2.5 w-6">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)] ${menuOpen ? 'top-1/2 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)] ${menuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'}`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
