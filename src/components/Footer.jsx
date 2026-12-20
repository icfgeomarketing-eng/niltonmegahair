import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { nav, site, whatsappLink, instagramLink } from '../config/site'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo variant="full" />
            <p>Especialista em extensão capilar. Método exclusivo, fita invisível e confecção de Mega Hair com acabamento de alto padrão.</p>
            <div className="footer__social">
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon size={18} /></a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={18} /></a>
            </div>
          </div>

          <div className="footer__col">
            <h3>Navegação</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Atendimento</h3>
            <ul>
              {site.locations.map((l) => (
                <li key={l.city} className="footer__loc">
                  <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                  <span>{l.city} – {l.state}<small>{l.address} – {l.district}</small></span>
                </li>
              ))}
              <li className="footer__loc">
                <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p>Aldeota · Fortaleza — Ceará</p>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden="true">Nilton</div>
    </footer>
  )
}
