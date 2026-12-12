import { useState } from 'react'
import { about, site, vision } from '../data/content'
import { asset, pad } from '../lib/env'
import { getImage, Picture } from '../components/Picture'
import { Rich } from '../components/Rich'
import { SectionLabel } from '../components/ui'

/**
 * Portrait « basse résolution » tramé en 2 couleurs (comme le reste du site),
 * qui passe en haute résolution au survol ou via le bouton.
 */
function Portrait() {
  const [hi, setHi] = useState(false)
  const entry = getImage(about.portrait.src)
  const dither = entry.dither

  return (
    <figure className="group">
      <div data-reveal="clip" className="relative aspect-[11/15] overflow-hidden bg-ink">
        <div data-parallax="5" className="absolute inset-x-0 -inset-y-[6%]">
          {dither && (
            <img
              src={asset(`images/${dither.src}`)}
              width={dither.width}
              height={dither.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
            />
          )}
          <Picture
            image={about.portrait.src}
            alt={about.portrait.alt}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="absolute inset-0"
            imgClassName={`h-full w-full object-cover transition-opacity duration-700 ease-[var(--ease-expo)] ${hi ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
          />
        </div>
      </div>
      <figcaption className="t-label mt-4 flex items-start justify-between gap-4 text-mute-paper">
        <span>
          Fig. 01 — {site.fullName}, {site.location}
        </span>
        <button
          type="button"
          aria-pressed={hi}
          onClick={() => setHi((v) => !v)}
          className="uline shrink-0 text-ink"
        >
          Haute résolution : {hi ? 'oui' : 'non'}
        </button>
      </figcaption>
    </figure>
  )
}

export function About() {
  return (
    <section
      id="a-propos"
      aria-labelledby="about-title"
      className="bg-paper text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)] [--rich-accent:var(--color-ink)]"
    >
      <div className="gutter grid gap-x-6 gap-y-14 py-[14vh] md:grid-cols-12">
        <SectionLabel index="03" className="text-mute-paper md:col-span-12">
          À propos
        </SectionLabel>

        <h2 id="about-title" data-split="lines" className="rich t-display t-xl md:col-span-11">
          <Rich text={about.title} />
        </h2>

        <div className="md:col-span-5">
          <Portrait />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="space-y-5 text-[1.0625rem] leading-relaxed">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-reveal="up" className={i === 0 ? 't-lead' : 'text-ink/85'}>
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-12">
            {about.facts.map((fact) => (
              <div key={fact.label} className="relative grid grid-cols-[8rem_1fr] gap-4 py-4 sm:grid-cols-[10rem_1fr]">
                <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
                <dt className="t-label pt-[0.2em] text-mute-paper">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-12">
          <h3 className="t-label text-mute-paper">Mes valeurs</h3>
          <ul data-reveal="stagger" className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, i) => (
              <li key={value.title} className="border-t border-ink/20 pt-5">
                <p className="t-label text-mute-paper">{pad(i + 1)}</p>
                <p className="t-display mt-3 text-[clamp(2.25rem,3.6vw,3.75rem)]">{value.title}</p>
                <p className="mt-4 max-w-[34ch] text-ink/85">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-12">
          <h3 className="t-label text-mute-paper">Ma vision</h3>
          <ul data-reveal="stagger" className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {vision.map((pillar) => (
              <li key={pillar.title} className="rounded-[1rem] bg-ink p-6 text-paper md:p-8">
                <p className="serif text-[clamp(2rem,3.4vw,3.25rem)] leading-none text-accent">{pillar.title}</p>
                <p className="mt-6 max-w-[34ch] text-paper/85">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
