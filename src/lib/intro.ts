/**
 * « Porte » d'intro partagée : fermée pendant le préchargeur et pendant les
 * transitions de page, ouverte quand le contenu devient visible.
 * Les composants y accrochent leurs animations d'entrée.
 */
type Listener = () => void

let isOpen = false
let listeners: Listener[] = []

export const intro = {
  get isOpen() {
    return isOpen
  },
  /** Appelle `cb` dès que l'intro est ouverte (immédiatement si elle l'est déjà). Retourne un désabonnement. */
  whenOpen(cb: Listener) {
    if (isOpen) {
      cb()
      return () => {}
    }
    listeners.push(cb)
    return () => {
      listeners = listeners.filter((l) => l !== cb)
    }
  },
  open() {
    if (isOpen) return
    isOpen = true
    const pending = listeners
    listeners = []
    pending.forEach((l) => l())
  },
  close() {
    isOpen = false
  },
}
