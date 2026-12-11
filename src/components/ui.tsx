import type { AnchorHTMLAttributes, ReactNode } from 'react'

/** Libellé qui « roule » au survol du lien/bouton parent. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

type ArrowDir = 'ne' | 'e' | 's' | 'w' | 'n'
const ROTATION: Record<ArrowDir, number> = { e: 0, s: 90, w: 180, n: -90, ne: -45 }

export function Arrow({ dir = 'e', className = '' }: { dir?: ArrowDir; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`}
      style={{ transform: `rotate(${ROTATION[dir]}deg)` }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  )
}

/** Étiquette de section « (03) — À propos ». */
export function SectionLabel({ index, children, className = '' }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`t-label flex gap-3 ${className}`}>
      {index && <span>({index})</span>}
      <span>{children}</span>
    </p>
  )
}

/** Lien externe : nouvel onglet sécurisé + mention pour les lecteurs d'écran. */
export function ExternalLink({ children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}
