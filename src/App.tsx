import { useEffect, useState } from 'react'
import { useRouter } from './lib/router'
import { View } from './routes'
import { initSmoothScroll, destroySmoothScroll, scrollToTarget } from './lib/scroll'
import { intro } from './lib/intro'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { Header } from './components/Header'
import { Menu } from './components/Menu'
import { PageTransition } from './components/PageTransition'
import { RouteAnnouncer } from './components/RouteAnnouncer'
import { Contact } from './sections/Contact'

export function App() {
  const { route, path } = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  // Ferme le menu à chaque changement de page.
  useEffect(() => setMenuOpen(false), [path])

  // Lien direct vers une ancre (ex. /#contact) : on y va une fois l'intro jouée.
  useEffect(
    () =>
      intro.whenOpen(() => {
        if (window.location.hash) scrollToTarget(window.location.hash, true)
      }),
    [],
  )

  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu
      </a>
      <Preloader />
      <Cursor />
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} />
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <PageTransition />
      <main id="main" tabIndex={-1} className="relative bg-ink outline-none">
        <View route={route} />
      </main>
      <Contact />
      <div className="grain" aria-hidden="true" />
      <RouteAnnouncer />
    </>
  )
}
