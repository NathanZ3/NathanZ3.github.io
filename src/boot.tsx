import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { RouterProvider, parseRoute, stripBase } from './lib/router'
import { preloadRoute } from './routes'

// On charge la vue demandée avant le premier rendu (pas de flash de chargement).
const initialRoute = parseRoute(stripBase(window.location.pathname))

preloadRoute(initialRoute).finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider preload={preloadRoute}>
        <App />
      </RouterProvider>
    </StrictMode>,
  )
})
