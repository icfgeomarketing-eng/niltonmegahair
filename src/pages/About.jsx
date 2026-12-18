import { Check, Quote } from 'lucide-react'
import Seo from '../components/Seo'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import SectionTitle from '../components/SectionTitle'
import CtaBand from '../components/CtaBand'
import { WhatsAppIcon } from '../components/BrandIcons'
import { images } from '../config/images'
import { whatsappLink } from '../config/site'
import { about, aboutStats, credentials, methodSteps } from '../config/content'

export default function About() {
  return (
    <>
      <Seo
        title="Sobre Nilton — Expert em Extensão Capilar"
        description="Conheça Nilton, especialista em extensão capilar com método exclusivo, técnica de fita invisível e confecção própria de Mega Hair em Fortaleza – CE."
        path="/sobre"
      />

      {/* ---------- HERO EDITORIAL ---------- */}
      <section className="page-hero about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__text">
            <Reveal>
              <p className="eyebrow">Sobre Nilton</p>
              <h1 className="page-hero__title">
                Expertise, técnica e <em>paixão</em> pela extensão capilar.
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="page-hero__lead">{about.intro}</p>
              <div className="page-hero__actions">
                <Button href={whatsappLink()} icon={null} iconLeft={<WhatsAppIcon size={18} />}>
                  Agendar avaliação
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal className="about-hero__media" delay={80}>
            <div className="about-hero__photo">
              <Img image={images.niltonLiso} priority sizes="(max-width: 900px) 92vw, 42vw" />
            </div>
            <div className="about-hero__small">
              <Img image={images.heroNilton} sizes="(max-width: 900px) 40vw, 16vw" />
            </div>
            <span className="about-hero__vertical">Nilton Mega Hair</span>
          </Reveal>
        </div>
      </section>

      {/* ---------- HISTÓRIA ---------- */}
      <section className="section section--light story">
        <div className="container story__grid">
          <div className="story__aside">
            <SectionTitle eyebrow="Trajetória" title={<>Um ofício levado a <em>sério.</em></>} />
          </div>
          <div className="story__body">
            {about.story.map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                <p className={i === 0 ? 'lead' : ''}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={200} className="story__quote">
              <Quote size={28} strokeWidth={1} aria-hidden="true" />
              <blockquote>{about.quote}</blockquote>
              <cite>— Nilton</cite>
            </Reveal>
          </div>
        </div>

        {/* Dados reais a preencher em config/content.js (aboutStats) */}
        <div className="container">
          <div className="stats">
            {aboutStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="stat">
                <span className={`stat__value ${s.value === '—' ? 'stat__value--pending' : ''}`}>{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- MÉTODO ---------- */}
      <section className="section section--dark method">
        <div className="container">
          <div className="method__head">
            <SectionTitle
              eyebrow="Método exclusivo"
              title={<>Especialização em <em>cada detalhe.</em></>}
            />
            <Reveal delay={100}>
              <p className="method__intro">
                O método de Nilton organiza cada atendimento em etapas claras. O resultado é uma extensão
                planejada para o seu fio — e não um modelo pronto aplicado a todas.
              </p>
            </Reveal>
          </div>
          <ol className="steps">
            {methodSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="step">
                <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- COMPROMISSO ---------- */}
      <section className="section section--light commit">
        <div className="container commit__grid">
          <Reveal className="commit__media">
            <Img image={images.fitaInvisivel} sizes="(max-width: 900px) 90vw, 38vw" />
            <span className="commit__tag">Fita Invisível</span>
          </Reveal>
          <div className="commit__text">
            <SectionTitle
              eyebrow="Compromisso"
              title={<>Qualidade e naturalidade <em>como regra.</em></>}
            />
            <div className="commit__list">
              {about.commitments.map((c, i) => (
                <Reveal key={c.title} delay={i * 100} className="commit__item">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- DIFERENCIAIS NO MERCADO ---------- */}
      <section className="section section--dark market">
        <div className="container market__grid">
          <div>
            <SectionTitle eyebrow="Por que Nilton" title={<>Diferenciais no mercado de <em>Mega Hair.</em></>} />
            <Reveal delay={120}>
              <Button to="/servicos" variant="outline">Conheça os serviços</Button>
            </Reveal>
          </div>
          <ul className="market__list">
            {about.marketDifferentials.map((d, i) => (
              <Reveal as="li" key={d} delay={i * 80}>
                <span className="market__check"><Check size={16} strokeWidth={2} aria-hidden="true" /></span>
                {d}
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Certificações/premiações: preencha `credentials` em config/content.js */}
        {credentials.length > 0 && (
          <div className="container credentials">
            {credentials.map((c) => <span key={c}>{c}</span>)}
          </div>
        )}
      </section>

      <CtaBand
        eyebrow="Vamos conversar"
        title={<>Seu cabelo merece um <em>especialista.</em></>}
        text="Agende uma avaliação e conheça o método de perto."
      />
    </>
  )
}
