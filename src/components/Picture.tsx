import type { ImgHTMLAttributes } from 'react'
import manifest from '../data/images.generated.json'
import type { ImageKey } from '../data/projects'
import { asset } from '../lib/env'

interface ImageEntry {
  width: number
  height: number
  widths: number[]
  lqip: string
  dither?: { src: string; width: number; height: number }
}

export const getImage = (key: ImageKey) => (manifest as Record<string, ImageEntry>)[key]

/** URL de la variante la plus proche d'une largeur cible. */
export function imageUrl(key: ImageKey, width = 960, format: 'webp' | 'avif' = 'webp') {
  const { widths } = getImage(key)
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1]
  return asset(`images/${key}-${w}.${format}`)
}

interface PictureProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height'> {
  image: ImageKey
  alt: string
  sizes: string
  className?: string
  imgClassName?: string
  /** Image au-dessus de la ligne de flottaison : chargement immédiat et prioritaire. */
  priority?: boolean
}

/** <picture> AVIF + WebP responsive, dimensions intrinsèques (zéro CLS) et aperçu flou (LQIP). */
export function Picture({ image, alt, sizes, className, imgClassName, priority, style, ...rest }: PictureProps) {
  const entry = getImage(image)
  const srcSet = (format: 'avif' | 'webp') =>
    entry.widths.map((w) => `${asset(`images/${image}-${w}.${format}`)} ${w}w`).join(', ')

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={imageUrl(image)}
        width={entry.width}
        height={entry.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
        style={{ backgroundImage: `url("${entry.lqip}")`, backgroundSize: 'cover', backgroundPosition: 'center', ...style }}
        {...rest}
      />
    </picture>
  )
}
