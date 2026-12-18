import Reveal from './Reveal'

export default function SectionTitle({ eyebrow, title, lead, align = 'left', as: H = 'h2', className = '' }) {
  return (
    <Reveal className={`section-title section-title--${align} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className="section-title__h">{title}</H>
      {lead && <p className="section-title__lead">{lead}</p>}
    </Reveal>
  )
}
