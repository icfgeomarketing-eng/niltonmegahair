import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/**
 * Botão padrão. Use `to` para rotas internas ou `href` para links externos.
 * variant: 'gold' | 'outline' | 'ghost' | 'dark'
 */
export default function Button({ to, href, variant = 'gold', icon: Icon = ArrowRight, iconLeft, children, className = '', ...rest }) {
  const cls = `btn btn--${variant} ${className}`
  const content = (
    <>
      {iconLeft}
      <span>{children}</span>
      {Icon && <Icon className="btn__icon" size={18} strokeWidth={1.6} aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
      {content}
    </a>
  )
}
