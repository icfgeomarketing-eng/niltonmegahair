# Nilton Mega Hair — Site institucional

Site estático em **React 19 + Vite + React Router DOM + Lucide React**, pronto para o **Cloudflare Pages**.

## Rodar localmente

```bash
npm install
npm run dev        # desenvolvimento: http://localhost:5173
npm run build      # gera a pasta dist/
npm run preview    # testa o build: http://localhost:4173
```

## Páginas

| Rota        | Página                                  |
|-------------|-----------------------------------------|
| `/`         | Home                                    |
| `/sobre`    | Sobre Nilton                            |
| `/servicos` | Serviços e Cursos (+ seção `#contato`)  |

## Onde editar

| O que                                         | Arquivo                     |
|-----------------------------------------------|-----------------------------|
| WhatsApp, telefone, Instagram, endereços, domínio | `src/config/site.js`    |
| Textos de serviços, diferenciais, galeria, Sobre, cursos, números | `src/config/content.js` |
| Fotos (arquivo, tamanho, texto alternativo)   | `src/config/images.js`      |
| Cores, fontes, espaçamentos                   | `src/styles/global.css` (bloco `:root`) |

Procure por **`[SUBSTITUIR]`** — marca todos os dados provisórios
(número de WhatsApp, Instagram, endereços, números da página Sobre, certificações,
conteúdo programático dos cursos e a frase de assinatura).

Na página Sobre, os números (anos de experiência etc.) aparecem como “—” até serem
preenchidos em `aboutStats`. A lista `credentials` fica oculta enquanto estiver vazia.

## Imagens

As fotos ficam em `public/images/` como WebP em várias larguras (carregamento responsivo via `srcset`).
Para trocar/adicionar fotos, rode:

```bash
python3 scripts/optimize_images.py /caminho/para/fotos-originais
```

(requer `pip install pillow`; os recortes ficam configurados no próprio script).

## Publicar no Cloudflare Pages

- **Framework preset:** Vite (ou None)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- Variável opcional: `NODE_VERSION=22`

O arquivo `public/_redirects` faz o fallback de rotas (`/* /index.html 200`), então
atualizar a página em `/sobre` ou `/servicos` funciona normalmente. `public/_headers`
define cache longo para os assets.

Depois de definir o domínio final, atualize `site.url` em `src/config/site.js`,
`public/robots.txt` e `public/sitemap.xml`.
