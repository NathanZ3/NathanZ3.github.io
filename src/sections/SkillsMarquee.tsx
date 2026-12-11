import { marquee } from '../data/content'
import { Marquee } from '../components/Marquee'

/** Deux bandeaux en sens inverse, pilotés par la vitesse du scroll (décoratif). */
export function SkillsMarquee() {
  return (
    <div aria-hidden="true" className="space-y-1 overflow-hidden bg-ink pb-[12vh] text-paper">
      <Marquee items={marquee} />
      <Marquee items={[...marquee].reverse()} reverse outline />
    </div>
  )
}
