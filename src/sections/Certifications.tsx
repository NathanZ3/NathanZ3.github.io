import { certifications } from '../data/content'
import { pad } from '../lib/env'
import { Arrow, ExternalLink, SectionLabel } from '../components/ui'

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="bg-ink pb-[14vh] text-paper">
      <div className="gutter">
        <header className="grid items-end gap-6 pb-10 md:grid-cols-12">
          <SectionLabel index="06" className="text-mute-ink md:col-span-3 md:pb-3">
            Diplômes & attestations
          </SectionLabel>
          <h2 id="certifications-title" data-split="chars" className="t-display t-xl md:col-span-7">
            Certifications
          </h2>
          <p className="t-label text-mute-ink md:col-span-2 md:pb-3 md:text-right">({pad(certifications.length)})</p>
        </header>

        <ul>
          {certifications.map((cert) => (
            <li key={cert.title} className="relative grid items-start gap-x-6 gap-y-3 py-8 md:grid-cols-12">
              <span data-reveal="line" aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
              <p className="t-label pt-[0.35em] text-mute-ink md:col-span-2">{cert.date}</p>
              <div className="md:col-span-4">
                <h3 className="text-[clamp(1.35rem,2.1vw,2rem)] font-bold leading-tight tracking-tight">{cert.title}</h3>
                <p className="t-label mt-2 text-mute-ink">{cert.issuer}</p>
              </div>
              <p className="max-w-[52ch] text-paper/80 md:col-span-4">{cert.description}</p>
              <div className="md:col-span-2 md:justify-self-end">
                {cert.url && (
                  <ExternalLink href={cert.url} className="pill">
                    Voir le diplôme <span className="sr-only">{cert.title}</span>
                    <Arrow dir="ne" />
                  </ExternalLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
