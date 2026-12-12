import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import { gsap } from '../lib/gsap'
import { pad } from '../lib/env'
import { Link } from '../lib/router'
import { projectKinds, projects, type ProjectKind } from '../data/projects'
import { DistortImage } from '../components/DistortImage'
import { Arrow, SectionLabel } from '../components/ui'

/** Largeur approximative (en em, police display condensée) du mot le plus long d'un titre : voir .t-fit. */
const fitEm = (title: string) => (Math.max(...title.split(/\s+/).map((word) => word.length)) * 0.5).toFixed(2)

const TONES = [
  'bg-paper text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]',
  'bg-ink-2 text-paper ring-1 ring-inset ring-paper/10',
  'bg-accent text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]',
]

/** Projets regroupés par famille (en poste, puis études), dans l'ordre de projectKinds. */
const GROUPS = (Object.keys(projectKinds) as ProjectKind[])
  .map((kind) => ({ kind, ...projectKinds[kind], items: projects.filter((p) => p.kind === kind) }))
  .filter((group) => group.items.length > 0)

/**
 * Projets en deux temps — « En poste » puis « Pendant mes études » — chacun en cartes empilées :
 * chaque carte reste collée en haut de l'écran pendant que la suivante glisse par-dessus ;
 * la carte recouverte recule et s'assombrit.
 */
export function Projects() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-stack]', el).forEach((stack) => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', stack)
        cards.forEach((card, i) => {
          const next = cards[i + 1]
          if (!next) return
          gsap
            .timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } })
            .to(card.querySelector('[data-card-inner]'), { scale: 0.9, ease: 'none' }, 0)
            .to(card.querySelector('[data-card-shade]'), { opacity: 0.65, ease: 'none' }, 0)
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={ref} id="projets" aria-labelledby="projets-title" className="relative bg-ink pb-[12vh] text-paper">
      <header className="gutter grid items-end gap-6 pb-12 pt-[6vh] md:grid-cols-12">
        <SectionLabel index="02" className="text-mute-ink md:col-span-3 md:pb-4">
          Projets sélectionnés
        </SectionLabel>
        <h2 id="projets-title" data-split="chars" className="t-display t-xxl md:col-span-7">
          Projets
        </h2>
        <p className="t-label text-mute-ink md:col-span-2 md:pb-4 md:text-right">({pad(projects.length)})</p>
      </header>

      {GROUPS.map((group, g) => (
        <div key={group.kind} className={g > 0 ? 'pt-[12vh]' : undefined}>
          <div className="gutter">
            <span data-reveal="line" aria-hidden="true" className="hairline" />
            <div className="grid gap-x-6 gap-y-4 pb-10 pt-6 md:grid-cols-12 md:items-end">
              <p className="t-label text-mute-ink md:col-span-3">
                {String.fromCharCode(65 + g)} — {group.period}
              </p>
              <h3
                id={`projets-${group.kind}`}
                className="serif text-[clamp(2.75rem,5.6vw,6rem)] leading-[0.92] text-accent md:col-span-5"
              >
                {group.title}
              </h3>
              <p className="max-w-[44ch] text-mute-ink md:col-span-4">
                {group.intro}{' '}
                <span className="t-label whitespace-nowrap">({pad(group.items.length)})</span>
              </p>
            </div>
          </div>

          <ol data-stack aria-labelledby={`projets-${group.kind}`} className="gutter space-y-6 md:space-y-0">
            {group.items.map((project, j) => {
              const i = projects.indexOf(project)
              return (
                <li
                  key={project.slug}
                  data-card
                  className="md:sticky md:pb-6"
                  style={{ top: `calc(var(--header-h) + ${j * 16}px)` }}
                >
                  <article
                    data-card-inner
                    aria-labelledby={`card-${project.slug}`}
                    className={`relative grid origin-top overflow-hidden rounded-[1.25rem] md:h-[calc(100svh-var(--header-h)-4.5rem)] md:min-h-[32rem] md:grid-cols-12 ${TONES[i % TONES.length]}`}
                  >
                    <div className="flex flex-col gap-6 p-6 md:col-span-5 md:p-10">
                      <div className="t-label flex flex-wrap justify-between gap-x-4 gap-y-1">
                        <span>
                          {pad(i + 1)} / {pad(projects.length)}
                        </span>
                        <span>
                          {projectKinds[project.kind].badge} · {project.year}
                        </span>
                      </div>
                      <div className="@container md:mt-auto">
                        <p className="t-label">
                          {project.category} — {project.context}
                        </p>
                        <h4
                          id={`card-${project.slug}`}
                          className="t-display t-xl t-fit mt-4"
                          style={{ '--fit': fitEm(project.title) } as CSSProperties}
                        >
                          {project.title}
                        </h4>
                      </div>
                      <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed">{project.summary}</p>
                      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                        {project.stack.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <div>
                        <Link to={`/projets/${project.slug}`} label={project.title} className="pill">
                          Voir le cas <span className="sr-only">{project.title}</span>
                          <Arrow dir="e" />
                        </Link>
                      </div>
                    </div>

                    <Link
                      to={`/projets/${project.slug}`}
                      label={project.title}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="relative block aspect-[16/10] md:col-span-7 md:aspect-auto md:p-4 md:pl-0"
                    >
                      <DistortImage
                        image={project.cover.src}
                        alt={project.cover.alt}
                        sizes="(min-width: 768px) 56vw, 100vw"
                        className="h-full w-full bg-ink md:rounded-[0.75rem]"
                      />
                    </Link>

                    <div
                      data-card-shade
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-ink opacity-0"
                    />
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      ))}
    </section>
  )
}
