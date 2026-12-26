import type { Product } from '../data/products'

const normalize = (text: string) => text.toLowerCase().replaceAll('ё', 'е')
const tokenize = (text: string) =>
  normalize(text)
    .split(/[^\p{L}\p{N}.%]+/u)
    .filter(Boolean)

/** Отбрасывает окончание, чтобы «курицу» нашло «курица», а «сыры» — «сыр». */
function stem(word: string) {
  if (word.length >= 6) return word.slice(0, -2)
  if (word.length === 5) return word.slice(0, -1)
  if (word.length === 4 && /[ыи]$/.test(word)) return word.slice(0, -1)
  return word
}

/** Ищет по русскому тексту, переводу и дополнительным словам товара. */
export function matchesQuery(product: Product, query: string, t: (text: string) => string) {
  const source = [product.name, product.pack, product.description]
  const text = [...source, ...source.map(t), product.keywords].join(' ')
  const plain = normalize(text)
  const tokens = tokenize(text)
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => plain.includes(word) || tokens.some((token) => token.startsWith(stem(word))))
}
