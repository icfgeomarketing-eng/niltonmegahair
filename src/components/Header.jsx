import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import { nav, whatsappLink, instagramLink, site } from '../config/site'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (item) => {
    if (item.to.includes('#')) return location.pathname + location.hash === item.to
    return location.pathname === item.to && !location.hash
  }

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav className="header__nav" aria-label="Menu principal">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`header__link ${isActive(item) ? 'is-active' : ''}`}
              aria-current={isActive(item) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header__cta">
          <Button href={whatsappLink()} icon={null} className="btn--sm">
            Agendar atendimento
          </Button>
        </div>
        <button
          className="header__toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} strokeWidth={1.4} /> : <Menu size={26} strokeWidth={1.4} />}
        </button>
      </div>

      <div className="mobile-menu" aria-hidden={!open}>
        <nav className="mobile-menu__nav" aria-label="Menu">
          {nav.map((item, i) => (
            <Link key={item.to} to={item.to} className={`mobile-menu__link ${isActive(item) ? 'is-active' : ''}`} style={{ '--i': i }} tabIndex={open ? 0 : -1}>
              <span className="mobile-menu__num">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <Button href={whatsappLink()} icon={null} iconLeft={<WhatsAppIcon size={18} />} tabIndex={open ? 0 : -1}>
            Agendar atendimento
          </Button>
          <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="mobile-menu__ig" tabIndex={open ? 0 : -1}>
            <InstagramIcon size={18} /> @{site.instagram}
          </a>
        </div>
      </div>
    </header>
  )
}
