/**
 * Optimisation des images du portfolio.
 *
 * Source  : assets/originals/**  (fichiers d'origine, jamais servis tels quels)
 * Sortie  : public/images/**      (AVIF + WebP, plusieurs largeurs)
 * Manifest: src/data/images.generated.json (dimensions, largeurs, LQIP)
 *
 * Usage : npm run images            (ne régénère que ce qui a changé)
 *         npm run images -- --force (tout régénérer)
 *
 * Pour ajouter une image : déposez-la dans assets/originals/<dossier>/<nom>.png|jpg|webp|avif
 * puis référencez "dossier/nom" dans src/data/projects.ts.
 */
import sharp from 'sharp'
import { readdir, mkdir, stat, writeFile, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'assets/originals')
const OUT = path.join(ROOT, 'public/images')
const MANIFEST = path.join(ROOT, 'src/data/images.generated.json')
const WIDTHS = [480, 960, 1600]
const FORCE = process.argv.includes('--force')

/** Recadrages spécifiques (en pixels de l'image source). */
const CROPS = {
  // Photo extraite du CV PDF : on ne garde que le buste sur le mur, sans l'intérieur de la pièce.
  'portrait/nathan-source': { left: 74, top: 36, width: 220, height: 300, rename: 'portrait/nathan', upscale: 2 },
}

/** Variantes « bitmap » tramées (dithering) générées en plus de la version couleur. */
const DITHER = new Set(['portrait/nathan'])

const INK = { r: 0x0d, g: 0x0d, b: 0x0b }
const PAPER = { r: 0xea, g: 0xe6, b: 0xdd }

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])),
  )
  return files.flat().filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
}

async function isFresh(src, out) {
  if (FORCE || !existsSync(out)) return false
  const [a, b] = await Promise.all([stat(src), stat(out)])
  return b.mtimeMs >= a.mtimeMs
}

/** Tramage ordonné (Bayer 4x4) en bichromie encre / papier, agrandi au plus proche voisin. */
async function dither(pipeline, outFile, scale = 3) {
  const src = await pipeline.toBuffer()
  const srcMeta = await sharp(src).metadata()
  const { data, info } = await sharp(src)
    .resize({ width: Math.round(srcMeta.width * 1.35), kernel: 'lanczos3' })
    .grayscale()
    .normalise()
    .sharpen({ sigma: 0.8 })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  const W = info.width * scale
  const H = info.height * scale
  const out = Buffer.alloc(W * H * 3)
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      // Léger gamma + contraste pour garder le relief du visage une fois tramé.
      const v = Math.min(1, Math.max(0, (Math.pow(data[y * info.width + x] / 255, 1.2) - 0.5) * 1.2 + 0.5))
      const t = (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16
      const c = v > t ? PAPER : INK
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) {
          const i = ((y * scale + dy) * W + (x * scale + dx)) * 3
          out[i] = c.r
          out[i + 1] = c.g
          out[i + 2] = c.b
        }
      }
    }
  }
  await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .png({ palette: true, colours: 2, compressionLevel: 9 })
    .toFile(outFile)
  return { width: W, height: H }
}

async function main() {
  const files = await walk(SRC)
  const manifest = existsSync(MANIFEST) && !FORCE ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {}
  let generated = 0

  for (const file of files) {
    const rel = path.relative(SRC, file).replace(/\\/g, '/').replace(/\.[^.]+$/, '')
    const crop = CROPS[rel]
    const key = crop?.rename ?? rel
    const outDir = path.join(OUT, path.dirname(key))
    const base = path.join(OUT, key)
    await mkdir(outDir, { recursive: true })

    let pipeline = sharp(file).rotate()
    if (crop) {
      pipeline = pipeline.extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
      if (crop.upscale) pipeline = pipeline.resize({ width: crop.width * crop.upscale, kernel: 'lanczos3' })
    }
    const buffer = await pipeline.toBuffer()
    const meta = await sharp(buffer).metadata()
    const widths = WIDTHS.filter((w) => w < meta.width)
    widths.push(meta.width)
    const uniq = [...new Set(widths)].sort((a, b) => a - b)

    const last = `${base}-${uniq.at(-1)}.avif`
    if (!(await isFresh(file, last)) || !manifest[key]) {
      for (const w of uniq) {
        const resized = sharp(buffer).resize({ width: w, withoutEnlargement: true })
        await resized.clone().avif({ quality: 58, effort: 5 }).toFile(`${base}-${w}.avif`)
        await resized.clone().webp({ quality: 80, effort: 5 }).toFile(`${base}-${w}.webp`)
      }
      const lqipBuf = await sharp(buffer).resize({ width: 20 }).blur(1.2).webp({ quality: 40 }).toBuffer()
      manifest[key] = {
        width: meta.width,
        height: meta.height,
        widths: uniq,
        lqip: `data:image/webp;base64,${lqipBuf.toString('base64')}`,
      }
      if (DITHER.has(key)) {
        const src = crop
          ? sharp(file).rotate().extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
          : sharp(file)
        const d = await dither(src, `${base}-dither.png`)
        manifest[key].dither = { src: `${key}-dither.png`, ...d }
      }
      generated++
      console.log(`✓ ${key} (${uniq.join(', ')})`)
    }
  }

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n')
  console.log(`${generated} image(s) générée(s), ${Object.keys(sorted).length} dans le manifest.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
