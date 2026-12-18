import Seo from '../components/Seo'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="page-hero notfound">
      <Seo title="Página não encontrada" description="A página que você procura não existe." />
      <div className="container">
        <p className="eyebrow">Erro 404</p>
        <h1 className="page-hero__title">Página não <em>encontrada.</em></h1>
        <p className="page-hero__lead">O endereço que você acessou não existe ou foi alterado.</p>
        <div className="page-hero__actions">
          <Button to="/">Voltar ao início</Button>
        </div>
      </div>
    </section>
  )
}
