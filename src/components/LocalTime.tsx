import { useEffect, useState } from 'react'
import { site } from '../data/content'

const formatter = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: site.timeZone })

/** Heure locale à Amiens, mise à jour en continu. */
export function LocalTime({ className = '' }: { className?: string }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10_000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span className={className}>
      <span className="sr-only">Heure locale à Amiens : </span>
      <span aria-hidden="true">Amiens </span>
      <time dateTime={now.toISOString()}>{formatter.format(now)}</time>
    </span>
  )
}
