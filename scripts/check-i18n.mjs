// Проверяет, что у каждого русского текста на сайте есть кыргызский и английский перевод.
import { readdirSync, readFileSync } from 'node:fs'

const dict = readFileSync('src/i18n/messages.ts', 'utf8')
const keys = new Set([...dict.matchAll(/^ {2}(?:'((?:[^'\\]|\\.)*)'|([А-Яа-яЁё]+)):/gm)].map((m) => m[1] ?? m[2]))
const files = readdirSync('src', { recursive: true })
  .filter((file) => /\.tsx?$/.test(file) && !file.includes('messages') && !file.includes('whatsapp') && !file.includes('i18n') && !file.includes('company') && !file.includes('search'))
const missing = new Set()
const used = new Set(['Сырный — Оптово-розничный продуктовый маркет в г. Ош'])
const raw = []

for (const file of files) {
  const source = readFileSync(`src/${file}`, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/ .*$|\{\/\*[\s\S]*?\*\/\}/gm, '')
  for (const line of source.split('\n')) {
    // Эти строки уходят продавцу по-русски и на сайте не показываются.
    if (/^\s*(cartName|whatsappText|keywords|value):|replaceAll\(|Url: |encodeURI/.test(line)) continue
    const visible = line.replace(/message: '[^']*'|value: '[^']*'/g, '')
    for (const m of visible.matchAll(/'([^']*[А-Яа-яЁё][^']*)'|"([^"]*[А-Яа-яЁё][^"]*)"/g)) {
      const text = m[1] ?? m[2]
      used.add(text)
      if (!keys.has(text)) missing.add(`${file}: ${text}`)
    }
    if (/[А-Яа-яЁё]/.test(visible.replace(/'[^']*'|"[^"]*"/g, ''))) raw.push(`${file}: ${visible.trim()}`)
  }
}
const unused = [...keys].filter((key) => !used.has(key))
if (missing.size) console.error('Нет перевода:\n' + [...missing].join('\n'))
if (raw.length) console.error('Текст без t():\n' + raw.join('\n'))
if (unused.length) console.warn('Лишние переводы:\n' + unused.join('\n'))
if (missing.size || raw.length) process.exit(1)
console.log(`Переводы на месте: ${used.size}`)
