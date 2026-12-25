import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { renderPage } from './src/page.js'

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'portfolio-html',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          const lang = html.includes('lang="en"') ? 'en' : 'fr'
          const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : ''
          const { head, body } = renderPage(lang, origin)
          return html.replace('<!-- metadata -->', head).replace('<!-- portfolio -->', body)
        }
      }
    }
  ],
  build: { rollupOptions: { input: ['index.html', 'en/index.html'] } }
})
