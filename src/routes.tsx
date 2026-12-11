import type { ComponentType } from 'react'
import type { Route } from './lib/router'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

/**
 * Les pages secondaires sont chargées à la demande (code splitting), mais
 * préchargées pendant le rideau de transition : aucun écran de chargement.
 */
const modules: {
  project?: ComponentType<{ slug: string }>
  veille?: ComponentType
} = {}

export async function preloadRoute(route: Route) {
  if (route.name === 'project' && !modules.project) {
    modules.project = (await import('./pages/ProjectPage')).default
  }
  if (route.name === 'veille' && !modules.veille) {
    modules.veille = (await import('./pages/VeillePage')).default
  }
}

export function View({ route }: { route: Route }) {
  switch (route.name) {
    case 'home':
      return <Home />
    case 'project': {
      const ProjectPage = modules.project
      return ProjectPage ? <ProjectPage key={route.slug} slug={route.slug} /> : null
    }
    case 'veille': {
      const VeillePage = modules.veille
      return VeillePage ? <VeillePage /> : null
    }
    default:
      return <NotFound />
  }
}
