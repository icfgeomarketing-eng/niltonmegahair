import { Check, MapPin, Clock, Phone, GraduationCap, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import Img from '../components/Img'
import LoopVideo from '../components/LoopVideo'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import SectionTitle from '../components/SectionTitle'
import { WhatsAppIcon, InstagramIcon } from '../components/BrandIcons'
import { images } from '../config/images'
import { site, whatsappLink, instagramLink, mapsLink } from '../config/site'
import { services, courseTopics } from '../config/content'

export default function Services() {
  return (
    <>
      <Seo
        title="Serviços e Cursos de Mega Hair"
        description="Fita invisível, confecção de Mega Hair, extensão capilar e cursos profissionais. Atendimento na Aldeota, em Fortaleza – CE. Agende pelo WhatsApp."
        path="/servicos"
      />

      {/* ---------- HERO ---------- */}
      <section className="page-hero services-hero">
        <div className="services-hero__bg" aria-hidden="true">
          <Img image={images.confeccao} priority sizes="100vw" alt="" />
        </div>
        <div className="container services-hero__inner">
          <Reveal>
            <p className="eyebrow">Serviços &amp; Cursos</p>
            <h1 className="page-hero__title">
              Técnica, acabamento e <em>personalização.</em>
            </h1>
            <p className="page-hero__lead">
              Soluções completas em extensão capilar — da confecção da peça à aplicação — e formação para
              profissionais que buscam excelência.
            </p>
          </Reveal>
          <Reveal delay={120} as="nav" className="services-hero__index" aria-label="Serviços">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`}>
                <span>{s.number}</span>
                {s.title}
                <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- SERVIÇOS ---------- */}
      <section className="section section--light svc-list">
        <div className="container">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className={`svc ${i % 2 ? 'svc--reverse' : ''}`}>
              <Reveal className="svc__media">
                <Img image={s.image} sizes="(max-width: 900px) 92vw, 44vw" />
                <span className="svc__num" aria-hidden="true">{s.number}</span>
                {s.video && (
                  <div className="svc__video">
                    <LoopVideo video={s.video} />
                    <span>Acabamento real</span>
                  </div>
                )}
              </Reveal>
              <Reveal className="svc__body" delay={120}>
                <p className="eyebrow">{s.course ? 'Formação profissional' : 'Serviço'}</p>
                <h2 className="svc__title">{s.title}</h2>
                <p className="svc__desc">{s.description}</p>
                <ul className="svc__points">
                  {s.points.map((p) => (
                    <li key={p}><Check size={15} strokeWidth={2} aria-hidden="true" /> {p}</li>
                  ))}
                </ul>
                <Button
                  href={whatsappLink(
                    s.course ? site.courseMessage : `Olá, Nilton! Vim pelo site e gostaria de saber mais sobre: ${s.title}.`,
                  )}
                  variant="dark"
                  icon={null}
                  iconLeft={<WhatsAppIcon size={18} />}
                >
                  {s.course ? 'Quero saber dos cursos' : 'Solicitar avaliação'}
                </Button>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- CURSOS ---------- */}
      <section className="section section--dark course" id="cursos-info">
        <div className="course__glow" aria-hidden="true" />
        <div className="container course__grid">
          <div className="course__text">
            <Reveal>
              <GraduationCap className="course__icon" size={36} strokeWidth={1} aria-hidden="true" />
            </Reveal>
            <SectionTitle
              eyebrow="Cursos de Mega Hair"
              title={<>Quer aprender técnicas profissionais de <em>Mega Hair?</em></>}
              lead="Aprenda com quem vive a extensão capilar todos os dias. Uma formação pensada para quem quer começar com segurança ou elevar o nível do próprio trabalho."
            />
            <Reveal delay={150} className="course__actions">
              <Button href={whatsappLink(site.courseMessage)} icon={null} iconLeft={<WhatsAppIcon size={18} />}>
                Quero informações sobre os cursos
              </Button>
            </Reveal>
          </div>
          <Reveal delay={100} className="course__panel">
            <h3>O que você vai desenvolver</h3>
            <ul>
              {courseTopics.map((t, i) => (
                <li key={t}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="course__note">Turmas, datas e investimento sob consulta.</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- CONTATO ---------- */}
      <section className="section section--light contact" id="contato">
        <div className="container">
          <SectionTitle
            eyebrow="Contato"
            title={<>Agende sua <em>avaliação.</em></>}
            lead="Atendimento com hora marcada no estúdio, na Aldeota, em Fortaleza. Fale diretamente pelo WhatsApp."
          />
          <div className="contact__grid">
            {site.locations.map((l, i) => (
              <Reveal key={l.city} delay={i * 100} className="loc-card">
                <span className="loc-card__state">{l.state}</span>
                <h3>{l.city}</h3>
                <ul>
                  <li>
                    <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {l.address}
                      <br />
                      {l.district} – {l.city}/{l.state}
                    </span>
                  </li>
                  <li><Clock size={16} strokeWidth={1.5} aria-hidden="true" />{l.hours}</li>
                  <li><Phone size={16} strokeWidth={1.5} aria-hidden="true" />{site.phoneDisplay}</li>
                </ul>
                <a className="loc-card__map" href={mapsLink(l)} target="_blank" rel="noopener noreferrer">
                  Ver no mapa <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Reveal>
            ))}
            <Reveal delay={200} className="contact-panel">
              <p className="eyebrow">Atendimento direto</p>
              <h3>Fale com Nilton</h3>
              <p>Tire dúvidas, solicite um orçamento ou reserve seu horário.</p>
              <div className="contact-panel__actions">
                <Button href={whatsappLink()} icon={null} iconLeft={<WhatsAppIcon size={18} />}>
                  Chamar no WhatsApp
                </Button>
                <Button href={instagramLink} variant="ghost" icon={null} iconLeft={<InstagramIcon size={18} />}>
                  @{site.instagram}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
