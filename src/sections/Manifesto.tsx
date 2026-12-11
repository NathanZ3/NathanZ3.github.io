import { manifesto } from '../data/content'
import { Rich } from '../components/Rich'
import { SectionLabel } from '../components/ui'

/** Texte manifeste : les mots s'allument un à un au fil du scroll. */
export function Manifesto() {
  return (
    <section aria-label="Présentation" className="gutter bg-ink py-[16vh] text-paper">
      <div className="grid gap-8 md:grid-cols-12">
        <SectionLabel index="01" className="text-mute-ink md:col-span-3">
          Manifeste
        </SectionLabel>
        <p data-fill className="rich t-manifesto md:col-span-9">
          <Rich text={manifesto} />
        </p>
      </div>
    </section>
  )
}
