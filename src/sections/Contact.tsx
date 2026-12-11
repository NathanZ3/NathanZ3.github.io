import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { site, footer } from '../data/content'
import { asset } from '../lib/env'
import { scrollToTarget } from '../lib/scroll'
import { LocalTime } from '../components/LocalTime'
import { Magnetic } from '../components/Magnetic'
import { Arrow, ExternalLink, Roll, SectionLabel } from '../components/ui'

/**
 * Contact = pied de page global, révélé « par en dessous » sur desktop
 * (le contenu de la page glisse et découvre le panneau orange fixe).
 */
export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'error'>('idle')

  useLayoutEffect(() => {
    const el = ref.current
    const content = inner.current
    if (!el || !content) return
    const ro = new ResizeObserver(() => el.style.setProperty('--footer-h', `${content.offsetHeight}px`))
    ro.observe(content)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (copied === 'idle') return
    const id = window.setTimeout(() => setCopied('idle'), 2600)
    return () => window.clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied('ok')
    } catch {
      setCopied('error')
    }
  }

  const year = new Date().getFullYear()

  return (
    <footer ref={ref} id="contact" aria-labelledby="contact-title" className="footer-reveal">
      <div
        ref={inner}
        className="footer-inner bg-accent text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]"
      >
        <div className="gutter flex flex-col pb-6 pt-[calc(var(--header-h)+4vh)]">
          <SectionLabel>Contact</SectionLabel>

          <h2
            id="contact-title"
            className="t-display mt-6 text-[clamp(4.5rem,min(19vw,26svh),20rem)]"
          >
            Parlons<span className="serif text-[0.8em]">-en.</span>
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.25}>
              <a href={`mailto:${site.email}`} className="pill !px-7 !py-5 !text-[0.8125rem] !normal-case">
                {site.email}
                <Arrow dir="ne" />
              </a>
            </Magnetic>
            <button type="button" onClick={copy} className="pill">
              <Roll>{copied === 'ok' ? 'Copiée !' : 'Copier l’adresse'}</Roll>
            </button>
            <p aria-live="polite" className="sr-only">
              {copied === 'ok' ? 'Adresse e-mail copiée dans le presse-papiers' : copied === 'error' ? 'Copie impossible, sélectionnez l’adresse manuellement' : ''}
            </p>
          </div>

          <div
            className={`mt-[8vh] grid gap-8 border-t border-ink/30 pt-6 sm:grid-cols-2 ${site.cv ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}
          >
            <div>
              <h3 className="t-label">Réseaux</h3>
              <ul className="mt-4 space-y-2 text-lg">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <ExternalLink href={s.href} className="inline-flex items-center gap-2">
                      <Roll>{s.label}</Roll>
                      <Arrow dir="ne" className="text-sm" />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
            {site.cv && (
              <div>
                <h3 className="t-label">Curriculum vitæ</h3>
                <ul className="mt-4 space-y-2 text-lg">
                  <li>
                    <a href={asset(site.cv)} download className="inline-flex items-center gap-2">
                      <Roll>Télécharger (PDF)</Roll>
                      <Arrow dir="s" className="text-sm" />
                    </a>
                  </li>
                  <li>
                    <ExternalLink href={asset(site.cv)} className="inline-flex items-center gap-2">
                      <Roll>Ouvrir le CV</Roll>
                      <Arrow dir="ne" className="text-sm" />
                    </ExternalLink>
                  </li>
                </ul>
              </div>
            )}
            <div>
              <h3 className="t-label">Localisation</h3>
              <p className="mt-4 text-lg">{site.location}</p>
              <LocalTime className="t-label mt-2 block" />
            </div>
            <div className="md:justify-self-end">
              <button type="button" onClick={() => scrollToTarget(0)} className="pill">
                Retour en haut <Arrow dir="n" />
              </button>
            </div>
          </div>

          <div className="t-label mt-10 flex flex-wrap justify-between gap-4">
            <p>
              © {year} {site.fullName}
            </p>
            <p>{footer.signature}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
