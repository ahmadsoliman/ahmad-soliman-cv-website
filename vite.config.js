import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { writeFileSync } from 'node:fs'

const srcFile = (f) => fileURLToPath(new URL(`./src/${f}`, import.meta.url))
// Fresh import on every request so edits to content.js show up instantly in dev.
const load = (f) => import(`${pathToFileURL(srcFile(f)).href}?t=${Date.now()}`)

/** Build only: inline the (small) CSS and preload key fonts -> no render-blocking requests. */
function inlineCss() {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html']
      const cssKey = Object.keys(bundle).find((k) => k.endsWith('.css'))
      if (!html || !cssKey) return
      const fonts = Object.keys(bundle).filter((k) => /(serif-latin-600|sans-latin-400)-normal.*\.woff2$/.test(k))
      const preload = fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`).join('')
      html.source = html.source.replace(
        new RegExp(`<link rel="stylesheet"[^>]*href="/${cssKey}"[^>]*>`),
        `${preload}<style>${bundle[cssKey].source}</style>`,
      )
      delete bundle[cssKey]
    },
  }
}

/** Renders src/content.js into index.html at build (and dev) time. */
function resumeContent() {
  let outDir = 'dist'
  let content
  return {
    name: 'resume-content',
    configResolved(cfg) {
      outDir = cfg.build.outDir
    },
    async transformIndexHtml(html) {
      content = await load('content.js')
      const { renderHead, renderBody } = await load('render.js')
      return html.replace('<!--head-->', renderHead(content)).replace('<!--app-->', renderBody(content))
    },
    handleHotUpdate({ file, server }) {
      if (file.endsWith('src/content.js') || file.endsWith('src/render.js')) {
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
    // robots.txt + sitemap.xml (sitemap only when site.url is set).
    closeBundle() {
      const url = content?.site?.url?.replace(/\/$/, '')
      writeFileSync(`${outDir}/robots.txt`, `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`)
      if (url)
        writeFileSync(
          `${outDir}/sitemap.xml`,
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>\n`,
        )
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), resumeContent(), inlineCss()],
  build: {
    target: 'es2022',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
  },
})
