import { skills, skillTags } from '../data/content'
import { pad } from '../lib/env'
import { SectionLabel } from '../components/ui'

/** Compétences : index typographique, balayage orange au survol. */
export function Skills() {
  return (
    <section id="competences" aria-labelledby="competences-title" className="bg-ink py-[14vh] text-paper">
      <div className="gutter">
        <header className="grid items-end gap-6 pb-10 md:grid-cols-12">
          <SectionLabel index="05" className="text-mute-ink md:col-span-3 md:pb-4">
            Savoir-faire
          </SectionLabel>
          <h2 id="competences-title" data-split="chars" className="t-display t-xxl md:col-span-9">
            Compétences
          </h2>
        </header>

        <ul>
          {skills.map((skill, i) => (
            <li
              key={skill.name}
              className="group relative grid items-baseline gap-x-6 gap-y-3 overflow-hidden py-6 transition-colors duration-500 hover:text-ink md:grid-cols-12 md:py-8"
            >
              <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100"
              />
              <span className="t-label relative text-mute-ink transition-colors duration-500 group-hover:text-ink md:col-span-1">
                {pad(i + 1)}
              </span>
              <h3 className="t-display t-lg relative transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3 md:col-span-5">
                {skill.name}
              </h3>
              <p className="relative max-w-[52ch] text-mute-ink transition-colors duration-500 group-hover:text-ink md:col-span-6">
                {skill.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          {[skillTags.cyber, skillTags.key].map((group, i) => (
            <div key={group.title} className={i === 0 ? 'md:col-span-5' : 'md:col-span-6 md:col-start-7'}>
              <h3 className="t-label text-mute-ink">{group.title}</h3>
              <ul data-reveal="stagger" className="mt-5 flex flex-wrap gap-2">
                {group.items.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
