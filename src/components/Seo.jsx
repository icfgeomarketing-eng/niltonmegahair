import { site } from '../config/site'

/** SEO por página — o React 19 leva <title> e <meta> automaticamente para o <head>. */
export default function Seo({ title, description, path = '/' }) {
  const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${site.url}${path}`} />
    </>
  )
}
