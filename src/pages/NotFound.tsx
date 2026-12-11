import { useRef } from 'react'
import { Link } from '../lib/router'
import { useDocumentMeta, usePageIntro } from '../lib/hooks'
import { Arrow } from '../components/ui'

export default function NotFound() {
  const root = useRef<HTMLElement>(null)
  useDocumentMeta('Page introuvable — Nathan Trichet', 'Cette page n’existe pas ou a été déplacée.')
  usePageIntro(root)

  return (
    <section
      ref={root}
      aria-labelledby="notfound-title"
      className="gutter flex min-h-[100svh] flex-col justify-center bg-ink pb-[8vh] pt-[calc(var(--header-h)+4vh)] text-paper"
    >
      <p className="t-label text-accent" data-intro-fade>
        Erreur 404
      </p>
      <h1 id="notfound-title" data-intro-chars className="t-display t-hero mt-6">
        Hors champ
      </h1>
      <p className="t-lead mt-8 max-w-[36ch] text-paper/85" data-intro-fade>
        Cette page n’existe pas, ou plus. Le reste du portfolio, lui, est bien là.
      </p>
      <div className="mt-10" data-intro-fade>
        <Link to="/" label="Accueil" className="pill">
          <Arrow dir="w" /> Retour à l’accueil
        </Link>
      </div>
    </section>
  )
}
