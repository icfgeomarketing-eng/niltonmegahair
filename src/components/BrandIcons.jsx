/* Ícones de marca desenhados à mão (o Lucide não inclui logotipos de marcas). */
export function WhatsAppIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 20.5l1.3-4.1A8.6 8.6 0 1 1 8 19.5l-4.5 1z" />
      <path d="M9.1 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1 1.4 1.7 1.9.4.3.8.5 1.2.7.2.1.4 0 .5-.1l.6-.8c.2-.2.3-.2.6-.1l1.5.7c.3.1.4.2.4.4 0 .5-.1 1.1-.5 1.4-.5.4-1.2.6-1.9.5-1.2-.2-2.5-.9-3.6-1.9-1.1-1-1.9-2.2-2.3-3.3-.2-.7-.2-1.4.1-1.9z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function InstagramIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  )
}
