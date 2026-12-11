import { useRef } from 'react'
import { DEFAULT_TITLE, useDocumentMeta, usePageIntro, useScrollAnimations } from '../lib/hooks'
import { Hero } from '../sections/Hero'
import { Manifesto } from '../sections/Manifesto'
import { Projects } from '../sections/Projects'
import { SkillsMarquee } from '../sections/SkillsMarquee'
import { About } from '../sections/About'
import { Journey } from '../sections/Journey'
import { Skills } from '../sections/Skills'
import { Certifications } from '../sections/Certifications'
import { VeilleTeaser } from '../sections/VeilleTeaser'
import { AfterBts } from '../sections/AfterBts'

export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  useDocumentMeta(DEFAULT_TITLE)
  usePageIntro(root)
  useScrollAnimations(root)

  return (
    <div ref={root}>
      <Hero />
      <Manifesto />
      <Projects />
      <SkillsMarquee />
      <About />
      <Journey />
      <Skills />
      <Certifications />
      <VeilleTeaser />
      <AfterBts />
    </div>
  )
}
