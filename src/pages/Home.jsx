import { Gem, Award, Sparkles, Scissors, ArrowUpRight, ArrowDown, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import SectionTitle from '../components/SectionTitle'
import CtaBand from '../components/CtaBand'
import { WhatsAppIcon } from '../components/BrandIcons'
import { images } from '../config/images'
import { asset, logo, videos } from '../config/assets'
import LoopVideo from '../components/LoopVideo'
import { whatsappLink } from '../config/site'
import { differentials, services, gallery, transformations } from '../config/content'

const icons = { Gem, Award, Sparkles, Scissors }

export default function Home() {
  return (
    <>
      <Seo
        title="Especialista em Extensão Capilar em Fortaleza"
        description="Extensão capilar com excelência e naturalidade. Método exclusivo, fita invisível, confecção de Mega Hair e cursos. Fortaleza e Boa Viagem – CE."
        path="/"
      />

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero__media">
          <Img image={images.heroNilton} priority sizes="(max-width: 900px) 100vw, 55vw" className="hero__img" />
          <div className="hero__shade" aria-hidden="true" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow hero__eyebrow">Especialista em Extensão Capilar</p>
            <h1 className="hero__title">
              Extensão capilar com <em>excelência</em> e naturalidade.
            </h1>
            <p className="hero__lead">
              Conheça um novo padrão em Mega Hair. Técnica, precisão e um método exclusivo para resultados que
              valorizam a beleza e a naturalidade dos cabelos.
            </p>
            <div className="hero__actions">
              <Button to="/servicos">Conheça nossos serviços</Button>
              <Button href={whatsappLink()} variant="outline" icon={null} iconLeft={<WhatsAppIcon size={18} />}>
                Fale pelo WhatsApp
              </Button>
            </div>
          </div>

          <div className="hero__badge" aria-hidden="true">
            <span className="hero__badge-ring">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text>
                  <textPath href="#circ" textLength="284" lengthAdjust="spacing">MÉTODO EXCLUSIVO · NILTON MEGA HAIR · </textPath>
                </text>
              </svg>
            </span>
            <span className="hero__badge-n">
              <img src={asset(logo.monogram)} alt="" width="400" height="319" />
            </span>
          </div>
        </div>

        <div className="hero__foot container">
          <span className="hero__places">Fortaleza – CE &nbsp;·&nbsp; Boa Viagem – CE</span>
          <a href="#especialista" className="hero__scroll">
            Role <ArrowDown size={14} strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <div className="marquee__group" key={k}>
              <span>Método Exclusivo</span><i>✦</i>
              <span>Fita Invisível</span><i>✦</i>
              <span>Confecção de Mega Hair</span><i>✦</i>
              <span>Extensão Capilar</span><i>✦</i>
              <span>Cursos Profissionais</span><i>✦</i>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- AUTORIDADE ---------- */}
      <section className="section section--light authority" id="especialista">
        <div className="container authority__grid">
          <Reveal className="authority__media">
            <div className="frame">
              <Img image={images.niltonOndasEscuras} sizes="(max-width: 900px) 90vw, 40vw" />
            </div>
            <div className="authority__caption">
              <span>Nilton</span>
              <small>Expert em Extensão Capilar</small>
            </div>
          </Reveal>

          <div className="authority__text">
            <SectionTitle eyebrow="O especialista" title={<>Muito além da <em>extensão capilar.</em></>} />
            <Reveal delay={100}>
              <p className="lead">
                Nilton é especialista em extensão capilar e trata cada aplicação como um trabalho autoral. Seu
                método exclusivo, o <strong className="brand-method">Método Hair Slim</strong>, nasce de um olhar
                técnico apurado e de uma atenção obsessiva aos detalhes.
              </p>
              <p>
                Da escolha da cor ao caimento final, tudo é planejado para que a extensão se integre ao seu cabelo
                — com conforto, leveza e um resultado que ninguém percebe, só admira.
              </p>
            </Reveal>
            <Reveal delay={200} className="authority__pillars">
              <div><strong>Técnica</strong><span>Precisão em cada mecha</span></div>
              <div><strong>Precisão</strong><span>Planejamento individual</span></div>
              <div><strong>Naturalidade</strong><span>Acabamento invisível</span></div>
            </Reveal>
            <Reveal delay={260}>
              <Button to="/sobre" variant="dark">Conheça o Nilton</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- DIFERENCIAIS ---------- */}
      <section className="section section--dark diffs">
        <div className="container">
          <div className="diffs__head">
            <SectionTitle
              eyebrow="Diferenciais"
              title={<>O padrão de quem é <em>especialista.</em></>}
            />
            <Reveal delay={120}>
              <p className="diffs__intro">
                Quatro pilares sustentam cada atendimento — e fazem da extensão capilar uma experiência de alto
                padrão do início ao fim.
              </p>
            </Reveal>
          </div>
          <div className="diffs__grid">
            {differentials.map((d, i) => {
              const Icon = icons[d.icon]
              return (
                <Reveal key={d.title} delay={i * 110} className="diff-card">
                  <span className="diff-card__num">0{i + 1}</span>
                  <Icon className="diff-card__icon" size={30} strokeWidth={1.1} aria-hidden="true" />
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- SERVIÇOS EM DESTAQUE ---------- */}
      <section className="section section--light featured">
        <div className="container">
          <div className="featured__head">
            <SectionTitle eyebrow="Serviços" title={<>Soluções sob <em>medida</em> para o seu cabelo.</>} />
            <Reveal delay={100}>
              <Button to="/servicos" variant="dark">Ver todos os serviços</Button>
            </Reveal>
          </div>
          <div className="featured__grid">
            {[
              { ...services[2], title: 'Aplicação de Mega Hair' },
              { ...services[0], title: 'Método Hair Slim de Fita Invisível', image: images.confeccao },
              { ...services[1], title: 'Confecção de Extensões', image: images.fitaInvisivel },
              services[3],
            ].map((s, i) => (
              <Reveal key={s.slug} delay={i * 90} className={`feature-card feature-card--${i + 1}`}>
                <Link to={`/servicos#${s.slug}`} className="feature-card__link">
                  <div className="feature-card__media">
                    <Img image={s.image} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" />
                  </div>
                  <div className="feature-card__body">
                    <span className="feature-card__num">{s.number}</span>
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                    <span className="feature-card__more">
                      Saiba mais <ArrowUpRight size={16} strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TRANSFORMAÇÕES ---------- */}
      <section className="section section--dark results">
        <div className="container">
          <SectionTitle
            eyebrow="Resultados"
            align="center"
            title={<>Transformações que <em>falam por si.</em></>}
            lead="Comprimento, volume e movimento — sem abrir mão da naturalidade."
          />
          <div className="ba-grid">
            {transformations.map((t, i) => (
              <Reveal key={i} delay={i * 140} className="ba">
                <div className="ba__pair">
                  <figure className="ba__item">
                    <Img image={t.before} sizes="(max-width: 700px) 45vw, 22vw" />
                    <figcaption>Antes</figcaption>
                  </figure>
                  <figure className="ba__item ba__item--after">
                    <Img image={t.after} sizes="(max-width: 700px) 45vw, 22vw" />
                    <figcaption>Depois</figcaption>
                  </figure>
                </div>
                <p className="ba__caption">{t.caption}</p>
              </Reveal>
            ))}
          </div>

          {/* Vídeo do acabamento — arquivo em public/videos, configurado em config/assets.js */}
          <div className="finish">
            <Reveal className="finish__text">
              <p className="eyebrow">Acabamento</p>
              <h3 className="finish__title">
                O acabamento, <em>de perto.</em>
              </h3>
              <p className="finish__lead">
                Fita rente à raiz, fios alinhados e uma transição que não se percebe. É assim que o método garante
                naturalidade até para quem olha bem de perto.
              </p>
              <ul className="finish__points">
                <li><Check size={15} strokeWidth={2} aria-hidden="true" /> Fita fina e rente ao couro cabeludo</li>
                <li><Check size={15} strokeWidth={2} aria-hidden="true" /> Transição invisível entre os fios</li>
                <li><Check size={15} strokeWidth={2} aria-hidden="true" /> Movimento e caimento naturais</li>
              </ul>
              <Button to="/servicos#fita-invisivel" variant="outline">Conheça a fita invisível</Button>
            </Reveal>
            <Reveal delay={150} className="finish__media">
              <div className="finish__frame">
                <LoopVideo video={videos.acabamentoFita} />
                <span className="finish__tag"><span className="finish__dot" aria-hidden="true" /> Acabamento real</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- GALERIA ---------- */}
      <section className="section section--light gallery-section">
        <div className="container">
          <SectionTitle
            eyebrow="Galeria"
            title={<>Beleza em <em>cada detalhe.</em></>}
            lead="Uma seleção de resultados que traduzem o método: fios longos, volumosos e naturais."
          />
          <div className="gallery">
            {gallery.map((g, i) => (
              <Reveal key={i} delay={(i % 3) * 100} className={`gallery__item ${g.span ? `gallery__item--${g.span}` : ''}`}>
                <Img image={g.image} sizes="(max-width: 700px) 50vw, 33vw" />
                <span className="gallery__label">{g.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Seu próximo nível de beleza <em>começa aqui.</em></>}
        text="Agende sua avaliação e descubra a extensão ideal para o seu cabelo."
      />
    </>
  )
}
