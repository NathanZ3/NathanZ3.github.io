import { journey } from '../data/content'
import { getProject } from '../data/projects'
import { Link } from '../lib/router'
import { Arrow, SectionLabel } from '../components/ui'

/** Titre affiché par la transition de page : celui du projet visé, sinon celui de l'étape. */
const linkLabel = (link: string, fallback: string) =>
  (link.startsWith('/projets/') && getProject(link.slice('/projets/'.length))?.title) || fallback

/** Parcours : chronologie en lignes éditoriales, du plus récent au plus ancien. */
export function Journey() {
  return (
    <section
      id="parcours"
      aria-labelledby="parcours-title"
      className="bg-paper pb-[14vh] text-ink [--focus:var(--color-ink)]"
    >
      <div className="gutter">
        <header className="grid items-end gap-6 pb-10 md:grid-cols-12">
          <SectionLabel index="04" className="text-mute-paper md:col-span-3 md:pb-4">
            Formation & expérience
          </SectionLabel>
          <h2 id="parcours-title" data-split="chars" className="t-display t-xxl md:col-span-9">
            Parcours
          </h2>
        </header>

        <ol>
          {journey.map((item) => (
            <li key={`${item.date}-${item.title}`} className="group relative grid gap-x-6 gap-y-3 py-7 md:grid-cols-12 md:py-9">
              <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
              <span
                aria-hidden="true"
                className="absolute -left-[var(--gutter)] top-0 h-full w-1 origin-top scale-y-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100"
              />
              <p className="t-label pt-[0.35em] md:col-span-3">{item.date}</p>
              <div className="flex flex-wrap items-start gap-3 md:col-span-2 md:flex-col">
                <span className="chip">{item.type}</span>
                {item.current && (
                  <span className="t-label flex items-center gap-2">
                    <span className="status-dot !mt-0" aria-hidden="true" />
                    En poste
                  </span>
                )}
              </div>
              <div className="transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-2 md:col-span-7">
                <h3 className="text-[clamp(1.35rem,2.1vw,2rem)] font-bold leading-tight tracking-tight">
                  {item.link ? (
                    <Link to={item.link} label={linkLabel(item.link, item.title)} className="uline">
                      {item.title}
                      <Arrow dir="e" className="ml-[0.3em] inline-block text-[0.6em] text-accent" />
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
                {(item.org || item.place) && (
                  <p className="t-label mt-2 text-mute-paper">{[item.org, item.place].filter(Boolean).join(' — ')}</p>
                )}
                <p className="mt-4 max-w-[62ch] text-ink/85">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
