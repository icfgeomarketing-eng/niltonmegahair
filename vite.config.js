import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`         → site normal para o Cloudflare Pages (pasta dist/)
// `npm run build:preview` → prévia em um único arquivo HTML (pasta preview-build/)
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    plugins: [react(), ...(single ? [viteSingleFile()] : [])],
    build: {
      outDir: single ? 'preview-build' : 'dist',
      assetsInlineLimit: single ? 100_000_000 : 0,
      copyPublicDir: !single,
    },
  }
})
