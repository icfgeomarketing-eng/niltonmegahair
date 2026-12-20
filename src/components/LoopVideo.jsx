import { useEffect, useRef } from 'react'
import { asset } from '../config/assets'

/**
 * Vídeo curto em loop, sem som. Só começa a carregar/tocar quando aparece
 * na tela e pausa quando sai (economiza dados no celular).
 */
export default function LoopVideo({ video, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.play().catch(() => {})
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      src={asset(video.src)}
      poster={asset(video.poster)}
      width={video.w}
      height={video.h}
      muted
      loop
      playsInline
      preload="none"
      aria-label={video.alt}
    />
  )
}
