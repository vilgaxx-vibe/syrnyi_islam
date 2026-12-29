// После сборки создаёт готовые страницы на трёх языках, robots.txt и sitemap.xml.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { pages, renderPage, siteUrl } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
const template = readFileSync('dist/index.html', 'utf8')

function replaceOnce(text, pattern, value) {
  if (!pattern.test(text)) throw new Error(`В index.html не найдено: ${pattern}`)
  return text.replace(pattern, () => value)
}

// Основные шрифты первого экрана загружаются сразу, без ожидания стилей.
const fonts = readdirSync('dist/assets')
  .filter((file) => /^(inter|manrope)-cyrillic-wght-normal.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${file}" />`)
if (fonts.length !== 2) throw new Error('Не найдены файлы шрифтов')

for (const { lang, path } of pages) {
  const { head, body } = renderPage(lang)
  let html = replaceOnce(template, /<html lang="ru">/, `<html lang="${lang}">`)
  html = replaceOnce(html, /<!--seo-->[\s\S]*<!--\/seo-->/, [head, ...fonts].join('\n    '))
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`)
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, html)
}

const alternates = pages
  .map(({ lang, url }) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`)
  .join('\n')
const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(({ url }) => `  <url>\n    <loc>${url}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`).join('\n')}
</urlset>
`,
)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
rmSync('.ssr', { recursive: true })
console.log(`Готовые страницы: ${pages.map(({ path }) => path).join(' ')}`)
