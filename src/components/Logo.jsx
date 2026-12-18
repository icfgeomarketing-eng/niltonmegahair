import { Link } from 'react-router-dom'
import { asset, logo } from '../config/assets'

/**
 * Logotipo oficial (arte em public/logo-*.webp).
 * variant="horizontal" → monograma + nome lado a lado (cabeçalho)
 * variant="full"       → versão empilhada completa (rodapé)
 */
export default function Logo({ variant = 'horizontal', onClick }) {
  return (
    <Link to="/" className={`logo logo--${variant}`} aria-label="Nilton Mega Hair — página inicial" onClick={onClick}>
      {variant === 'full' ? (
        <img src={asset(logo.full)} alt={logo.alt} width="680" height="659" className="logo__full" />
      ) : (
        <>
          <img src={asset(logo.monogram)} alt="" width="400" height="319" className="logo__mark" />
          <img src={asset(logo.text)} alt={logo.alt} width="660" height="167" className="logo__text" />
        </>
      )}
    </Link>
  )
}
