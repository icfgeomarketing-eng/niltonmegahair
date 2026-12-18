import { Link } from 'react-router-dom'

/** Logotipo textual NILTON MEGA HAIR com monograma "N". */
export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="Nilton Mega Hair — página inicial" onClick={onClick}>
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E5CC91" />
            <stop offset=".55" stopColor="#C9A45C" />
            <stop offset="1" stopColor="#9A7A3A" />
          </linearGradient>
        </defs>
        <path d="M19 50V18h3l19.5 24.6V18H45v32h-3L22.5 25.4V50z" fill="url(#logo-g)" />
        <path d="M8 22C18 8 40 6 54 20" fill="none" stroke="url(#logo-g)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Nilton</span>
        <span className="logo__sub">Mega Hair</span>
      </span>
    </Link>
  )
}
