import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { prefersReducedMotion, asset, pad } from '../lib/env'
import { Link } from '../lib/router'
import { site } from '../data/content'
import { ExternalLink, Roll } from './ui'
import { LocalTime } from './LocalTime'

const ITEMS = [
  { label: 'Projets', to: '/#projets' },
  { label: 'À propos', to: '/#a-propos' },
  { label: 'Parcours', to: '/#parcours' },
  { label: 'Compétences', to: '/#competences' },
  { label: 'Certifications', to: '/#certifications' },
  { label: 'Veille', to: '/veille' },
  { label: 'Contact', to: '/#contact' },
]

/** Menu plein écran : rideau en clip-path, liens XXL en cascade, focus piégé, Échap pour fermer. */
export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    const el = panel.current
    if (!el) return
    const ctx = gsap.context(() => {
      const fast = prefersReducedMotion()
      gsap.set(el, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' })
      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { autoAlpha: 1 })
        .to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: fast ? 0.01 : 1, ease: 'expo.inOut' })
        .from('[data-menu-link]', { yPercent: 110, duration: fast ? 0.01 : 1.1, ease: 'expo.out', stagger: 0.05 }, '-=0.45')
        .from('[data-menu-meta]', { autoAlpha: 0, y: 20, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, '<0.2')
    }, el)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const t = tl.current
    if (!t) return
    if (open) {
      lockScroll()
      t.timeScale(1).play()
      const focusTimer = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('a')?.focus(), 400)
      return () => window.clearTimeout(focusTimer)
    }
    unlockScroll()
    t.timeScale(1.8).reverse()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        document.querySelector<HTMLElement>('[aria-controls="menu"]')?.focus()
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const toggle = document.querySelector<HTMLElement>('[aria-controls="menu"]')
      const focusables = [
        ...(toggle ? [toggle] : []),
        ...panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ]
      const firstEl = focusables[0]
      const lastEl = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault()
        lastEl.focus()
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault()
        firstEl.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      ref={panel}
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation principale"
      inert={!open}
      data-lenis-prevent
      className="invisible fixed inset-0 z-40 overflow-y-auto bg-ink text-paper"
    >
      <nav className="gutter grid min-h-full gap-10 pb-8 pt-[calc(var(--header-h)+3vh)] md:grid-cols-12">
        <ol className="group/menu md:col-span-8">
          {ITEMS.map((item, i) => (
            <li key={item.to} className="overflow-hidden">
              <Link
                to={item.to}
                label={item.label}
                onClick={onClose}
                data-menu-link
                className="t-display flex items-start gap-4 py-[0.04em] text-[clamp(2.25rem,min(9.5vh,12.5vw),8rem)] transition-opacity duration-500 hover:!opacity-100 focus-visible:!opacity-100 group-hover/menu:opacity-30"
              >
                <span className="t-label pt-[0.9em] text-accent">{pad(i + 1)}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="flex flex-col justify-end gap-8 md:col-span-4">
          <div data-menu-meta className="space-y-2">
            <p className="t-label text-mute-ink">Écrire</p>
            <a href={`mailto:${site.email}`} className="uline text-lg">
              {site.email}
            </a>
          </div>
          <div data-menu-meta className="space-y-2">
            <p className="t-label text-mute-ink">Réseaux</p>
            <ul className="flex gap-6 text-lg">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <ExternalLink href={s.href}>
                    <Roll>{s.label}</Roll>
                  </ExternalLink>
                </li>
              ))}
              {site.cv && (
                <li>
                  <ExternalLink href={asset(site.cv)}>
                    <Roll>CV (PDF)</Roll>
                  </ExternalLink>
                </li>
              )}
            </ul>
          </div>
          <p data-menu-meta className="t-label text-mute-ink">
            <LocalTime /> — {site.location}
          </p>
        </div>
      </nav>
    </div>
  )
}
