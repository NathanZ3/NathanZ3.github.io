import { afterBts } from '../data/content'
import { Arrow, ExternalLink, SectionLabel } from '../components/ui'

/** « Et après le BTS SIO ? » — débouchés et poursuites d'études. */
export function AfterBts() {
  return (
    <section
      aria-labelledby="apres-bts-title"
      className="bg-paper pb-[16vh] text-ink [--focus:var(--color-ink)] [--pill-fill:var(--color-ink)] [--pill-text:var(--color-paper)]"
    >
      <div className="gutter">
        <span data-reveal="line" aria-hidden="true" className="hairline" />
        <div className="grid gap-6 pt-[10vh] md:grid-cols-12">
          <SectionLabel index="08" className="text-mute-paper md:col-span-3">
            Débouchés
          </SectionLabel>
          <div className="md:col-span-9">
            <h2 id="apres-bts-title" data-split="lines" className="t-display t-xl">
              {afterBts.title}
            </h2>
            <p data-reveal="up" className="t-lead mt-6 max-w-[44ch] text-ink/85">
              {afterBts.subtitle}
            </p>
            <p data-reveal="up" className="t-label mt-6 flex max-w-[60ch] gap-3 leading-relaxed">
              <span className="status-dot" aria-hidden="true" />
              <span>{afterBts.note}</span>
            </p>
          </div>
        </div>

        <div data-reveal="stagger" className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {afterBts.groups.map((group) => (
            <div key={group.title} className="border-t border-ink pt-5">
              <h3 className="t-label">{group.title}</h3>
              <ul className="mt-6 space-y-3 text-[1.0625rem] leading-snug">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.55em] block size-1.5 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid items-end gap-8 md:grid-cols-12">
          <p data-reveal="up" className="t-lead md:col-span-7">
            {afterBts.conclusion}
          </p>
          <div className="md:col-span-5 md:justify-self-end">
            <ExternalLink href={afterBts.link.href} className="pill">
              {afterBts.link.label} <Arrow dir="ne" />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}
