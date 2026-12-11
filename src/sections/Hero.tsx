import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/env'
import { Link } from '../lib/router'
import { hero, site } from '../data/content'
import { HeroField } from '../components/HeroField'
import { Magnetic } from '../components/Magnetic'
import { Arrow } from '../components/ui'

/**
 * Hero : nom en capitales condensées XXL, champ de pixels WebGL derrière.
 * Les lettres montent à la fin du préchargeur (usePageIntro dans Home),
 * puis les deux lignes s'écartent quand on scrolle.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      tl.to('[data-hero-line="1"]', { xPercent: -9 }, 0)
        .to('[data-hero-line="2"]', { xPercent: 9 }, 0)
        .to('[data-hero-content]', { yPercent: 28, autoAlpha: 0.2 }, 0)
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      <HeroField />

      <div
        data-hero-content
        className="gutter relative flex flex-1 flex-col pb-[max(1.5rem,3svh)] pt-[calc(var(--header-h)+1rem)]"
      >
        <div className="t-label flex items-start justify-between gap-6 text-mute-ink" data-intro-fade>
          <span>{hero.kicker}</span>
          <span>({site.location})</span>
        </div>

        <h1
          id="hero-title"
          aria-label={`${site.fullName} — ${hero.title}`}
          className="t-display t-hero mt-auto pt-[6svh]"
        >
          {/* Noms insécables (SplitText découpe en lettres) ; « (Portfolio) » passe dessous, à droite,
              quand il ne tient pas à côté du prénom (tablettes, fenêtres étroites). */}
          <span data-hero-line="1" className="flex flex-wrap items-start justify-between gap-x-6">
            <span data-intro-chars className="whitespace-nowrap">
              {site.firstName}
            </span>
            <span
              className="serif ml-auto mt-[0.12em] hidden text-[0.2em] leading-none text-accent sm:block"
              data-intro-fade
            >
              ({hero.title})
            </span>
          </span>
          <span data-hero-line="2" className="block whitespace-nowrap text-right">
            <span data-intro-chars>{site.lastName}</span>
          </span>
        </h1>

        <div className="mt-[4svh] grid items-end gap-6 md:grid-cols-12">
          <p className="t-lead max-w-[30ch] md:col-span-5" data-intro-fade>
            {hero.tagline}
          </p>
          <p className="t-label flex gap-3 md:col-span-4 md:pb-1" data-intro-fade>
            <span className="status-dot" aria-hidden="true" />
            <span>{hero.status}</span>
          </p>
          <div className="md:col-span-3 md:justify-self-end" data-intro-fade>
            <Magnetic strength={0.4}>
              <Link
                to="/#projets"
                label="Projets"
                className="group relative grid size-32 place-items-center overflow-hidden rounded-full border border-paper/40 text-center transition-colors duration-500 hover:border-accent hover:text-ink focus-visible:border-accent focus-visible:text-ink md:size-36"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
                />
                <span className="t-label relative flex flex-col items-center gap-2 px-4">
                  {hero.cta}
                  <Arrow dir="s" className="text-base" />
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
