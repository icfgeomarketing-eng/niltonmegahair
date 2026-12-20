/**
 * Caminho de arquivos estáticos (logo etc.).
 * Na prévia em arquivo único, scripts/build_preview.mjs embute os arquivos
 * em window.__ASSETS e este helper devolve a versão embutida.
 */
export const asset = (path) =>
  (typeof window !== 'undefined' && window.__ASSETS?.[path]) || path

export const logo = {
  monogram: '/logo-monograma.webp', // 400 x 319
  text: '/logo-texto.webp', // 660 x 167
  full: '/logo-completo.webp', // 680 x 659
  alt: 'Nilton Hair Extensions',
}

/** Vídeos (public/videos). Para trocar, substitua os arquivos mantendo os nomes. */
export const videos = {
  acabamentoFita: {
    src: '/videos/acabamento-fita.mp4',
    poster: '/videos/acabamento-fita-poster.webp',
    w: 576,
    h: 1024,
    alt: 'Vídeo mostrando de perto o acabamento da fita invisível rente à raiz',
  },
}
