import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Preenche %SITE_URL% no index.html (canonical, og:url, og:image). Crawlers de
 * Open Graph pedem URL absoluta: defina SITE_URL=https://seu-dominio no deploy
 * (variável de ambiente ou .env). Sem ela, os caminhos ficam relativos.
 */
function siteUrl(url: string): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url.replace(/\/+$/, '')),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), siteUrl(env.SITE_URL ?? '')],
  }
})
