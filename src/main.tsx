/**
 * Point d'entrée volontairement minuscule.
 * Le préchargeur est déjà peint par index.html (HTML + CSS inline) : on laisse le navigateur
 * l'afficher, PUIS on télécharge l'application (React, GSAP, styles) — qui n'est donc
 * jamais bloquante pour le premier affichage.
 */
let started = false
const start = () => {
  if (started) return
  started = true
  void import('./boot')
}

requestAnimationFrame(() => setTimeout(start, 0))
// Onglet ouvert en arrière-plan : requestAnimationFrame y est suspendu.
setTimeout(start, 120)
