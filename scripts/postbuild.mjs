/**
 * Étape post-build pour l'hébergement statique :
 * - dist/projets/<slug>.html et dist/veille.html = copies de index.html → GitHub Pages sert ces routes
 *   avec un statut 200 (indexation, aperçus de liens) ;
 * - dist/404.html = copie de index.html → toute autre URL affiche la page 404 de l'application ;
 * - dist/.nojekyll → GitHub Pages sert les fichiers tels quels ;
 * - dist/sitemap.xml + ligne « Sitemap: » dans dist/robots.txt, à partir de VITE_SITE_URL.
 */
import { appendFile, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parseEnv } from 'node:util'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const indexHtml = path.join(dist, 'index.html')

const projectsSource = await readFile(path.join(root, 'src/data/projects.ts'), 'utf8')
const slugs = [...projectsSource.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1])
const routes = ['/', ...slugs.map((s) => `/projets/${s}`), '/veille']

await mkdir(path.join(dist, 'projets'), { recursive: true })
for (const route of routes.slice(1)) await copyFile(indexHtml, path.join(dist, `${route.slice(1)}.html`))
await copyFile(indexHtml, path.join(dist, '404.html'))
await writeFile(path.join(dist, '.nojekyll'), '')

// Même priorité que Vite : variable d'environnement, sinon fichier .env.
const envFile = path.join(root, '.env')
const fileEnv = existsSync(envFile) ? parseEnv(readFileSync(envFile, 'utf8')) : {}
const siteUrl = (process.env.VITE_SITE_URL || fileEnv.VITE_SITE_URL || '').replace(/\/+$/, '')

let sitemap = 'sitemap ignoré : VITE_SITE_URL non définie'
if (/^https?:\/\//.test(siteUrl) && !siteUrl.includes('example.com')) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map((r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  await writeFile(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  await appendFile(path.join(dist, 'robots.txt'), `\nSitemap: ${siteUrl}/sitemap.xml\n`)
  sitemap = `sitemap.xml pour ${siteUrl}`
}
console.log(`postbuild : ${routes.length - 1} routes statiques, 404.html, .nojekyll, ${sitemap}.`)
