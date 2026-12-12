import { useRef, useState } from 'react'
import { getProject, projectKinds, projects, type Project } from '../data/projects'
import { pad } from '../lib/env'
import { Link } from '../lib/router'
import { useDocumentMeta, usePageIntro, useScrollAnimations } from '../lib/hooks'
import { DistortImage } from '../components/DistortImage'
import { Picture } from '../components/Picture'
import { Lightbox } from '../components/Lightbox'
import { Arrow, ExternalLink, SectionLabel } from '../components/ui'
import NotFound from './NotFound'

const MISSING = 'À préciser'

function ProjectView({ project }: { project: Project }) {
  const root = useRef<HTMLDivElement>(null)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const kind = projectKinds[project.kind]

  useDocumentMeta(`${project.title} — Projet · Nathan Trichet`, project.summary)
  usePageIntro(root)
  useScrollAnimations(root)

  const meta = [
    { label: 'Année', value: project.year },
    { label: 'Type', value: project.category },
    { label: 'Cadre', value: project.context },
    { label: 'Équipe', value: project.team ?? MISSING },
    { label: 'Rôle', value: project.role ?? MISSING },
  ]

  let block = 0
  const nextBlock = () => pad(++block)

  return (
    <div ref={root}>
      {/* En-tête */}
      <header className="gutter bg-ink pb-12 pt-[calc(var(--header-h)+6vh)] text-paper">
        <div className="t-label flex flex-wrap items-center justify-between gap-4" data-intro-fade>
          <Link to="/#projets" label="Projets" className="inline-flex items-center gap-2">
            <Arrow dir="w" /> <span className="uline">Tous les projets</span>
          </Link>
          <span className="text-mute-ink">
            Projet {pad(index + 1)} / {pad(projects.length)}
          </span>
        </div>

        <p className="t-label mt-[8vh] flex flex-wrap items-center gap-x-4 gap-y-2" data-intro-fade>
          <span className={`chip ${project.kind === 'etudes' ? 'border-accent text-accent' : ''}`}>{kind.badge}</span>
          <span className="text-mute-ink">{kind.period}</span>
        </p>

        <h1 data-intro-chars className="t-display t-xxl mt-6">
          {project.title}
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <p className="t-lead max-w-[40ch] md:col-span-5" data-intro-fade>
            {project.summary}
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-6 md:col-start-7 md:grid-cols-3" data-intro-fade>
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="t-label text-mute-ink">{m.label}</dt>
                <dd className={`mt-2 ${m.value === MISSING ? 'italic text-mute-ink' : ''}`}>{m.value}</dd>
              </div>
            ))}
            <div>
              <dt className="t-label text-mute-ink">Stack</dt>
              <dd className="mt-2">{project.stack.join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Visuel principal */}
      <div className="gutter bg-ink pb-[10vh]">
        <DistortImage
          image={project.cover.src}
          alt={project.cover.alt}
          sizes="100vw"
          priority
          className="aspect-[4/3] w-full rounded-[1rem] bg-ink-2 md:aspect-[16/8]"
        />
      </div>

      {/* Contenu */}
      <article
        className="bg-paper py-[12vh] text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]"
        aria-label={`Étude de cas : ${project.title}`}
      >
        <div className="gutter space-y-[10vh]">
          <section className="grid gap-6 md:grid-cols-12">
            <SectionLabel index={nextBlock()} className="text-mute-paper md:col-span-3">
              Le projet
            </SectionLabel>
            <div className="space-y-6 md:col-span-8">
              {project.description.map((p, i) => (
                <p key={i} data-reveal="up" className={i === 0 ? 'text-[clamp(1.4rem,2.3vw,2.25rem)] leading-tight tracking-tight' : 't-lead text-ink/85'}>
                  {p}
                </p>
              ))}
            </div>
          </section>

          {project.sections.map((section) => (
            <section key={section.title} className="grid gap-6 md:grid-cols-12">
              <SectionLabel index={nextBlock()} className="text-mute-paper md:col-span-3">
                {section.title}
              </SectionLabel>
              <div className="space-y-5 md:col-span-8">
                {section.paragraphs.map((p, i) => (
                  <p key={i} data-reveal="up" className="t-lead text-ink/85">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section className="grid gap-6 md:grid-cols-12">
            <SectionLabel index={nextBlock()} className="text-mute-paper md:col-span-3">
              Fonctionnalités
            </SectionLabel>
            <ol className="md:col-span-8">
              {project.features.map((feature, i) => (
                <li key={feature} className="relative grid grid-cols-[3rem_1fr] items-baseline py-5">
                  <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
                  <span className="t-label text-mute-paper">{pad(i + 1)}</span>
                  <span className="text-[clamp(1.25rem,1.9vw,1.75rem)] font-semibold leading-tight tracking-tight">{feature}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-6 md:grid-cols-12">
            <SectionLabel index={nextBlock()} className="text-mute-paper md:col-span-3">
              {project.links.source || project.links.live ? 'Technologies & liens' : 'Technologies & diffusion'}
            </SectionLabel>
            <div className="md:col-span-8">
              <ul className="flex flex-wrap gap-2" aria-label="Technologies utilisées">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip !text-[0.8125rem]">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                {project.links.source && (
                  <ExternalLink href={project.links.source} className="pill">
                    {project.links.sourceLabel ?? 'Code source'} <Arrow dir="ne" />
                  </ExternalLink>
                )}
                {project.links.live ? (
                  <ExternalLink href={project.links.live} className="pill">
                    Voir le site <Arrow dir="ne" />
                  </ExternalLink>
                ) : project.links.note ? (
                  <p className="t-label max-w-[48ch] leading-relaxed text-mute-paper">{project.links.note}</p>
                ) : (
                  <p className="t-label text-mute-paper">Démo en ligne : non disponible</p>
                )}
              </div>
            </div>
          </section>
        </div>
      </article>

      {/* Galerie */}
      {project.gallery.length > 0 && (
        <section aria-labelledby="galerie-title" className="gutter bg-ink py-[12vh] text-paper">
          <div className="flex items-end justify-between gap-6 pb-10">
            <h2 id="galerie-title" data-split="chars" className="t-display t-xl">
              Galerie
            </h2>
            <p className="t-label text-mute-ink">({pad(project.gallery.length)})</p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {project.gallery.map((image, i) => (
              <li key={image.src} className={i === 0 ? 'md:col-span-2' : ''}>
                <div data-reveal="clip" className="overflow-hidden rounded-[0.75rem]">
                  <button
                    type="button"
                    onClick={() => setLightbox(i)}
                    className="group block w-full cursor-zoom-in bg-ink-2 focus-visible:outline-offset-[-4px]"
                  >
                    <span className="sr-only">Agrandir l’image : </span>
                    <Picture
                      image={image.src}
                      alt={image.alt}
                      sizes={i === 0 ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
                      imgClassName="h-auto w-full transition-transform duration-1000 ease-[var(--ease-expo)] group-hover:scale-[1.03]"
                    />
                  </button>
                </div>
                <p className="t-label mt-3 text-mute-ink">
                  {pad(i + 1)} — {image.alt}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Projet suivant */}
      <nav aria-label="Projet suivant" className="border-t border-paper/10 bg-ink text-paper">
        <Link
          to={`/projets/${next.slug}`}
          label={next.title}
          className="gutter group block py-[12vh]"
        >
          <p className="t-label text-mute-ink">
            Projet suivant — {pad(projects.indexOf(next) + 1)} / {pad(projects.length)}
          </p>
          <p className="t-display t-xxl mt-6 flex items-center gap-[0.15em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-4">
            {next.title}
            <Arrow dir="e" className="text-[0.5em] text-accent" />
          </p>
        </Link>
        <div className="gutter pb-12">
          <Link to="/#projets" label="Projets" className="pill">
            <Arrow dir="w" /> Tous les projets
          </Link>
        </div>
      </nav>

      {lightbox !== null && (
        <Lightbox images={project.gallery} index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />
      )}
    </div>
  )
}

export default function ProjectPage({ slug }: { slug: string }) {
  const project = getProject(slug)
  return project ? <ProjectView project={project} /> : <NotFound />
}
