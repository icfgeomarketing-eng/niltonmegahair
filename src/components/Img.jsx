/**
 * Imagem responsiva (WebP com srcset) a partir do catálogo em config/images.js
 */
export default function Img({ image, sizes = '100vw', className = '', priority = false, alt, style }) {
  // Prévia em arquivo único: imagens embutidas por scripts/build_preview.mjs
  const inline = typeof window !== 'undefined' && window.__IMG?.[image.file]
  const srcSet = inline ? undefined : image.widths.map((w) => `/images/${image.file}-${w}.webp ${w}w`).join(', ')
  const fallback = inline || `/images/${image.file}-${image.widths[image.widths.length - 1]}.webp`
  return (
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={image.w}
      height={image.h}
      alt={alt ?? image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  )
}
