import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import { BASE } from './env'
import { intro } from './intro'
import { transition } from './transition'
import { getLenis, scrollToTarget } from './scroll'
import { ScrollTrigger } from './gsap'

/**
 * Routeur minimal (History API) : 3 vues, transitions animées, restauration du scroll.
 * Routes : "/", "/projets/:slug", "/veille".
 */
export type Route = { name: 'home' } | { name: 'project'; slug: string } | { name: 'veille' } | { name: 'notfound' }

const baseNoSlash = BASE.replace(/\/$/, '')

export function stripBase(pathname: string) {
  let p = baseNoSlash && pathname.startsWith(baseNoSlash) ? pathname.slice(baseNoSlash.length) : pathname
  if (!p.startsWith('/')) p = `/${p}`
  return p.replace(/\/+$/, '') || '/'
}

export function parseRoute(path: string): Route {
  if (path === '/') return { name: 'home' }
  if (path === '/veille') return { name: 'veille' }
  const project = path.match(/^\/projets\/([a-z0-9-]+)$/)
  if (project) return { name: 'project', slug: project[1] }
  return { name: 'notfound' }
}

/** Chemin applicatif ("/projets/x", "/#contact") → URL réelle (avec la base). */
export const toHref = (to: string) => `${baseNoSlash}${to}`

interface NavigateOptions {
  label?: string
}
interface GoOptions extends NavigateOptions {
  pop?: boolean
  scrollY?: number
}

interface RouterValue {
  path: string
  route: Route
  navigate: (to: string, opts?: NavigateOptions) => void
}

const RouterContext = createContext<RouterValue | null>(null)

export function RouterProvider({
  children,
  preload,
}: {
  children: ReactNode
  preload: (route: Route) => Promise<unknown>
}) {
  const [path, setPath] = useState(() => stripBase(window.location.pathname))
  const pathRef = useRef(path)
  pathRef.current = path
  const busy = useRef(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  const go = useCallback(
    async (nextPath: string, hash: string, opts: GoOptions) => {
      if (busy.current) return
      busy.current = true
      if (!opts.pop) history.replaceState({ ...(history.state ?? {}), scrollY: window.scrollY }, '')

      await Promise.all([transition.cover(opts.label), preload(parseRoute(nextPath)).catch(() => undefined)])

      if (!opts.pop) history.pushState({ scrollY: 0 }, '', toHref(nextPath) + hash)
      intro.close()
      flushSync(() => setPath(nextPath))

      const lenis = getLenis()
      if (hash) scrollToTarget(hash, true)
      else if (lenis) lenis.scrollTo(opts.scrollY ?? 0, { immediate: true, force: true })
      else window.scrollTo(0, opts.scrollY ?? 0)
      ScrollTrigger.refresh()
      document.getElementById('main')?.focus({ preventScroll: true })

      await transition.reveal(() => intro.open())
      busy.current = false

      // Si l'utilisateur a navigué (bouton retour) pendant la transition, on se resynchronise.
      const current = stripBase(window.location.pathname)
      if (current !== nextPath) void go(current, window.location.hash, { pop: true })
    },
    [preload],
  )

  const navigate = useCallback(
    (to: string, opts: NavigateOptions = {}) => {
      const url = new URL(to, window.location.origin)
      const nextPath = url.pathname.replace(/\/+$/, '') || '/'
      if (nextPath === pathRef.current) {
        history.replaceState(history.state, '', toHref(nextPath) + url.hash)
        scrollToTarget(url.hash || 0)
        return
      }
      void go(nextPath, url.hash, opts)
    },
    [go],
  )

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const next = stripBase(window.location.pathname)
      if (next === pathRef.current) {
        if (window.location.hash) scrollToTarget(window.location.hash)
        return
      }
      void go(next, window.location.hash, { pop: true, scrollY: (e.state as { scrollY?: number } | null)?.scrollY ?? 0 })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [go])

  const value = useMemo(() => ({ path, route: parseRoute(path), navigate }), [path, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const value = useContext(RouterContext)
  if (!value) throw new Error('useRouter doit être utilisé dans <RouterProvider>')
  return value
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string
  /** Texte affiché pendant la transition de page. */
  label?: string
}

export function Link({ to, label, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to, { label })
  }
  return <a href={toHref(to)} onClick={handleClick} {...rest} />
}
