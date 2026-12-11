import { useRef, type MouseEvent } from 'react'
import { veille } from '../data/content'
import { pad } from '../lib/env'
import { Link } from '../lib/router'
import { scrollToTarget } from '../lib/scroll'
import { useDocumentMeta, usePageIntro, useScrollAnimations } from '../lib/hooks'
import { DistortImage } from '../components/DistortImage'
import { Arrow, ExternalLink, SectionLabel } from '../components/ui'

const sectionId = (i: number) => `partie-${i + 1}`

export default function VeillePage() {
  const root = useRef<HTMLDivElement>(null)
  useDocumentMeta(`${veille.title} — Veille technologique · Nathan Trichet`, veille.lead)
  usePageIntro(root)
  useScrollAnimations(root)

  const jump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    scrollToTarget(`#${id}`)
    history.replaceState(history.state, '', `#${id}`)
  }

  return (
    <div ref={root}>
      <header className="gutter bg-ink pb-12 pt-[calc(var(--header-h)+6vh)] text-paper">
        <div className="t-label flex flex-wrap items-center justify-between gap-4" data-intro-fade>
          <Link to="/#veille" label="Accueil" className="inline-flex items-center gap-2">
            <Arrow dir="w" /> <span className="uline">Retour à l’accueil</span>
          </Link>
          <span className="text-mute-ink">{veille.kicker}</span>
        </div>
        <h1 data-intro-chars className="t-display t-hero mt-[8vh]">
          {veille.title}
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="t-lead max-w-[44ch] md:col-span-6" data-intro-fade>
            {veille.lead}
          </p>
          <p className="t-label text-mute-ink md:col-span-3 md:col-start-10 md:text-right" data-intro-fade>
            {veille.sections.length} parties · {veille.sources.length} sources
          </p>
        </div>
      </header>

      <div className="gutter bg-ink pb-[10vh]">
        <DistortImage
          image={veille.image.src}
          alt={veille.image.alt}
          sizes="100vw"
          priority
          className="aspect-[4/3] w-full rounded-[1rem] bg-ink-2 md:aspect-[21/9]"
        />
      </div>

      <article
        aria-label={`${veille.kicker} : ${veille.title}`}
        className="bg-paper py-[12vh] text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]"
      >
        <div className="gutter grid gap-x-6 gap-y-16 md:grid-cols-12">
          <aside className="md:col-span-3">
            <div className="space-y-10 md:sticky md:top-[calc(var(--header-h)+1rem)]">
              <nav aria-label="Sommaire">
                <p className="t-label text-mute-paper">Sommaire</p>
                <ol className="mt-4 space-y-2">
                  {veille.sections.map((s, i) => (
                    <li key={s.title}>
                      <a href={`#${sectionId(i)}`} onClick={(e) => jump(e, sectionId(i))} className="group flex gap-3">
                        <span className="t-label pt-[0.3em] text-mute-paper">{pad(i + 1)}</span>
                        <span className="uline">{s.title}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#sources" onClick={(e) => jump(e, 'sources')} className="flex gap-3">
                      <span className="t-label pt-[0.3em] text-mute-paper">{pad(veille.sections.length + 1)}</span>
                      <span className="uline">Sources</span>
                    </a>
                  </li>
                </ol>
              </nav>
              <div>
                <p className="t-label text-mute-paper">Mots-clés</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {veille.keywords.map((k) => (
                    <li key={k} className="chip">
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="t-label text-mute-paper">Acteurs majeurs</p>
                <ul className="mt-4 space-y-1">
                  {veille.players.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="t-label text-mute-paper">Date de rédaction</p>
                <p className={`mt-2 ${veille.date ? '' : 'italic text-mute-paper'}`}>{veille.date ?? 'À préciser'}</p>
              </div>
            </div>
          </aside>

          <div className="space-y-[10vh] md:col-span-8 md:col-start-5">
            {veille.sections.map((section, i) => (
              <section key={section.title} id={sectionId(i)} aria-labelledby={`${sectionId(i)}-titre`} className="scroll-mt-28">
                <SectionLabel index={pad(i + 1)} className="text-mute-paper">
                  Partie
                </SectionLabel>
                <h2 id={`${sectionId(i)}-titre`} data-split="lines" className="t-display t-lg mt-4">
                  {section.title}
                </h2>
                {section.paragraphs && (
                  <div className="mt-8 space-y-5">
                    {section.paragraphs.map((p, j) => (
                      <p key={j} data-reveal="up" className={j === 0 ? 't-lead' : 't-lead text-ink/85'}>
                        {p}
                      </p>
                    ))}
                  </div>
                )}
                {section.items && (
                  <dl className="mt-8">
                    {section.items.map((item) => (
                      <div key={item.term} className="relative grid gap-3 py-6 md:grid-cols-8 md:gap-6">
                        <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
                        <dt className="text-[1.25rem] font-bold leading-tight tracking-tight md:col-span-3">{item.term}</dt>
                        <dd className="text-ink/85 md:col-span-5">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            ))}

            <section id="sources" aria-labelledby="sources-titre" className="scroll-mt-28">
              <SectionLabel index={pad(veille.sections.length + 1)} className="text-mute-paper">
                Pour aller plus loin
              </SectionLabel>
              <h2 id="sources-titre" data-split="lines" className="t-display t-lg mt-4">
                Sources
              </h2>
              <ul className="mt-8">
                {veille.sources.map((source) => (
                  <li key={source.href} className="relative">
                    <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
                    <ExternalLink href={source.href} className="group grid gap-2 py-5 md:grid-cols-8 md:gap-6">
                      <span className="t-label pt-[0.3em] text-mute-paper md:col-span-3">{source.publisher}</span>
                      <span className="flex items-start justify-between gap-4 md:col-span-5">
                        <span className="uline">{source.title}</span>
                        <Arrow dir="ne" className="mt-1 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </span>
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  )
}
