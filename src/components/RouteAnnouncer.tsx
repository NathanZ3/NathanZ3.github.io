import { useEffect, useRef, useState } from 'react'
import { useRouter } from '../lib/router'

/** Annonce le titre de la nouvelle page aux lecteurs d'écran après chaque navigation. */
export function RouteAnnouncer() {
  const { path } = useRouter()
  const [message, setMessage] = useState('')
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const id = window.setTimeout(() => setMessage(document.title), 120)
    return () => window.clearTimeout(id)
  }, [path])

  return (
    <p aria-live="assertive" aria-atomic="true" className="sr-only">
      {message}
    </p>
  )
}
