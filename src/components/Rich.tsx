import { Fragment } from 'react'

/** Rend « texte *mot* texte » avec le mot en italique éditorial (classe parente `.rich`). */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/g)
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

/** Version texte brut (pour aria-label, title…). */
export const plain = (text: string) => text.replace(/\*(.+?)\*/g, '$1')
