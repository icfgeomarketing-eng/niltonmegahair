/**
 * Imagem responsiva (WebP com srcset) a partir do catálogo em config/images.js
 */
export default function Img({ image, sizes = '100vw', className = '', priority = false, alt, style }) {
  const srcSet = image.widths.map((w) => `/images/${image.file}-${w}.webp ${w}w`).join(', ')
  const fallback = `/images/${image.file}-${image.widths[image.widths.length - 1]}.webp`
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
