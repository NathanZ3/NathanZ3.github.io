/** Registre de la transition de page (rideau), implémentée par <PageTransition />. */
interface TransitionApi {
  cover: (label?: string) => Promise<void>
  reveal: (onStart?: () => void) => Promise<void>
}

let api: TransitionApi | null = null

export const transition = {
  register(impl: TransitionApi) {
    api = impl
    return () => {
      if (api === impl) api = null
    }
  },
  cover: (label?: string) => (api ? api.cover(label) : Promise.resolve()),
  reveal: (onStart?: () => void) => {
    if (api) return api.reveal(onStart)
    onStart?.()
    return Promise.resolve()
  },
}
