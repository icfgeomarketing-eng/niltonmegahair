import { useEffect, useState } from 'react'
import { whatsappLink } from '../config/site'
import { WhatsAppIcon } from './BrandIcons'

/** Botão flutuante de WhatsApp — aparece depois que a pessoa começa a rolar a página. */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      className={`wa-float ${visible ? 'is-visible' : ''}`}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com Nilton pelo WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <WhatsAppIcon size={28} strokeWidth={1.5} />
      <span className="wa-float__label">Agende pelo WhatsApp</span>
    </a>
  )
}
