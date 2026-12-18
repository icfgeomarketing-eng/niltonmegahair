import Reveal from './Reveal'
import Button from './Button'
import { whatsappLink, instagramLink, site } from '../config/site'
import { WhatsAppIcon, InstagramIcon } from './BrandIcons'

/** Faixa de chamada para ação usada no fim das páginas. */
export default function CtaBand({ eyebrow = 'Agendamento', title, text, button = 'Agende seu atendimento', message }) {
  return (
    <section className="cta-band">
      <div className="cta-band__glow" aria-hidden="true" />
      <div className="container cta-band__inner">
        <Reveal>
          <p className="eyebrow eyebrow--center">{eyebrow}</p>
          <h2 className="cta-band__title">{title}</h2>
          {text && <p className="cta-band__text">{text}</p>}
          <div className="cta-band__actions">
            <Button href={whatsappLink(message)} icon={null} iconLeft={<WhatsAppIcon size={18} />}>
              {button}
            </Button>
            <Button href={instagramLink} variant="ghost" icon={null} iconLeft={<InstagramIcon size={18} />}>
              @{site.instagram}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
