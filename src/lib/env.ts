/** Chemin de base de l'app (« / » ou « /nom-du-repo/ » sur GitHub Pages). */
export const BASE = import.meta.env.BASE_URL

/** URL d'un fichier du dossier public, compatible avec un déploiement en sous-dossier. */
export const asset = (path: string) => `${BASE}${path.replace(/^\/+/, '')}`

const matches = (query: string) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)')

/** Souris / trackpad (pas d'écran tactile) : curseur custom, effets magnétiques, survols WebGL. */
export const hasFinePointer = () => matches('(hover: hover) and (pointer: fine)')

let webgl: boolean | null = null
export function supportsWebGL() {
  if (webgl !== null) return webgl
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null
    webgl = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webgl = false
  }
  return webgl
}

export const pad = (n: number, size = 2) => String(n).padStart(size, '0')
