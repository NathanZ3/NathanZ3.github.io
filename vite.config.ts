import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH permet de déployer dans un sous-dossier (ex. GitHub Pages : "/nom-du-repo/").
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: env.BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    build: {
      target: 'es2022',
      assetsInlineLimit: 0,
    },
  }
})
