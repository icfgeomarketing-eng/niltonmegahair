// Embute imagens e favicon no HTML gerado por `vite build --mode single`,
// produzindo um único arquivo que abre em qualquer navegador (PC ou celular).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'

const out = 'preview-build/index.html'
const dir = 'public/images'
const MAX = 960

const best = {}
for (const f of readdirSync(dir)) {
  const m = f.match(/^(.+)-(\d+)\.webp$/)
  if (!m) continue
  const [, name, w] = m
  const width = Number(w)
  const cur = best[name]
  // maior largura até 960px (ou a menor disponível)
  if (!cur || (width <= MAX && (cur.width > MAX || width > cur.width)) || (cur.width > MAX && width < cur.width)) {
    best[name] = { width, file: f }
  }
}

const map = Object.fromEntries(
  Object.entries(best).map(([name, { file }]) => [
    name,
    `data:image/webp;base64,${readFileSync(`${dir}/${file}`).toString('base64')}`,
  ]),
)

const assets = Object.fromEntries(
  ['logo-monograma.webp', 'logo-texto.webp', 'logo-completo.webp'].map((f) => [
    `/${f}`,
    `data:image/webp;base64,${readFileSync(`public/${f}`).toString('base64')}`,
  ]),
)

assets['/videos/acabamento-fita.mp4'] =
  `data:video/mp4;base64,${readFileSync('public/videos/acabamento-fita.mp4').toString('base64')}`
assets['/videos/acabamento-fita-poster.webp'] =
  `data:image/webp;base64,${readFileSync('public/videos/acabamento-fita-poster.webp').toString('base64')}`

let html = readFileSync(out, 'utf8')
html = html.replace(/<link rel="preload" as="image"[\s\S]*?\/>\s*/, '')
html = html.replace(
  'href="/favicon.png"',
  `href="data:image/png;base64,${readFileSync('public/favicon.png').toString('base64')}"`,
)
html = html.replace(/<link rel="apple-touch-icon"[^>]*>\s*/, '')
html = html.replace('<head>', `<head>\n<script>window.__IMG=${JSON.stringify(map)};window.__ASSETS=${JSON.stringify(assets)}</script>`)
const target = 'preview/nilton-mega-hair-previa.html'
writeFileSync(target, html)
console.log(`${target}: ${(html.length / 1024 / 1024).toFixed(2)} MB`, Object.keys(map).length, 'imagens')
