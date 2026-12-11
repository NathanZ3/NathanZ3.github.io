import { veille } from '../data/content'
import { Link } from '../lib/router'
import { DistortImage } from '../components/DistortImage'
import { Arrow, SectionLabel } from '../components/ui'

/** Accroche vers l'article de veille technologique (page /veille). */
export function VeilleTeaser() {
  return (
    <section
      id="veille"
      aria-labelledby="veille-title"
      className="bg-paper py-[14vh] text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]"
    >
      <div className="gutter grid gap-x-6 gap-y-10 md:grid-cols-12">
        <div className="flex flex-col md:col-span-6">
          <SectionLabel index="07" className="text-mute-paper">
            {veille.kicker}
          </SectionLabel>
          <h2 id="veille-title" data-split="chars" className="t-display t-xxl mt-8">
            {veille.title}
          </h2>
          <p data-reveal="up" className="t-lead mt-8 max-w-[38ch]">
            {veille.lead}
          </p>
          <ul data-reveal="stagger" className="mt-8 flex flex-wrap gap-2" aria-label="Mots-clés">
            {veille.keywords.map((k) => (
              <li key={k} className="chip">
                {k}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link to="/veille" label={veille.title} className="pill">
              Lire la veille <Arrow dir="e" />
            </Link>
          </div>
        </div>

        <Link
          to="/veille"
          label={veille.title}
          tabIndex={-1}
          aria-hidden="true"
          data-cursor="view"
          data-cursor-label="Lire"
          className="block md:col-span-6"
        >
          <DistortImage
            image={veille.image.src}
            alt={veille.image.alt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[740/629] w-full rounded-[1rem] bg-ink"
          />
        </Link>
      </div>
    </section>
  )
}
