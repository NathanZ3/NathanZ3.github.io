/**
 * Étape post-build pour l'hébergement statique :
 * - dist/404.html = copie de index.html → les routes (/projets/…, /veille) fonctionnent sur GitHub Pages ;
 * - dist/.nojekyll → GitHub Pages sert les fichiers tels quels.
 */
import { copyFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve(import.meta.dirname, '../dist')
await copyFile(path.join(dist, 'index.html'), path.join(dist, '404.html'))
await writeFile(path.join(dist, '.nojekyll'), '')
console.log('postbuild : 404.html et .nojekyll générés.')
