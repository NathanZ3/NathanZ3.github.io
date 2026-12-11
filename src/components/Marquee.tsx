import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/env'
import { getScrollDirection, getScrollVelocity } from '../lib/scroll'

/**
 * Bandeau défilant infini. Sa vitesse et son inclinaison suivent la vitesse de scroll,
 * son sens suit la direction du scroll. Décoratif : masqué aux lecteurs d'écran
 * (les mêmes informations figurent dans la section Compétences).
 */
export function Marquee({
  items,
  reverse = false,
  outline = false,
}: {
  items: string[]
  reverse?: boolean
  outline?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    const track = el?.querySelector<HTMLElement>('[data-track]')
    if (!el || !track || prefersReducedMotion()) return

    const loop = gsap.fromTo(
      track,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 34, ease: 'none', repeat: -1 },
    )
    const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.6, ease: 'power3' })
    let speed = 1
    let dir = 1
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) loop.resume()
      else loop.pause()
    })
    io.observe(el)

    const tick = () => {
      if (!visible) return
      const v = getScrollVelocity()
      const d = getScrollDirection()
      if (d !== 0) dir = d
      speed += (1 + Math.min(Math.abs(v) / 5, 7) - speed) * 0.08
      loop.timeScale(speed * dir)
      skewTo(gsap.utils.clamp(-10, 10, v * -0.35))
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      io.disconnect()
      loop.kill()
    }
  }, [reverse])

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span
            className={`t-display whitespace-nowrap px-[0.18em] text-[clamp(3.5rem,10vw,9.5rem)] ${outline ? 'text-transparent [-webkit-text-stroke:1px_var(--color-paper)]' : ''}`}
          >
            {item}
          </span>
          <span className="px-[0.4em] text-[clamp(1.5rem,3vw,3rem)] text-accent">✶</span>
        </span>
      ))}
    </div>
  )

  return (
    <div ref={root} aria-hidden="true" className="overflow-hidden py-[0.1em]">
      <div data-track className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  )
}
