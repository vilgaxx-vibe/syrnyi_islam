import { site } from './data/site'
import { languages, langPath, translate, type Lang } from './i18n'

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const locales: Record<Lang, string> = { ru: 'ru_RU', ky: 'ky_KG', en: 'en_US' }

export const pageTitle = (lang: Lang) => translate(lang, 'Сырный — продукты оптом и в розницу в Оше')

/** Данные о магазине для карточки в Google. Телефон добавится, когда в site.ts будет номер магазина. */
const storeData = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'GroceryStore',
  '@id': `${site.url}/#store`,
  name: translate(lang, site.name),
  url: site.url + langPath(lang),
  image: `${site.url}/og.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: translate(lang, 'ул. Алайская, 35А'),
    addressLocality: translate(lang, 'Ош'),
    addressCountry: 'KG',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: site.opens,
    closes: site.closes,
  },
  currenciesAccepted: 'KGS',
  hasMap: site.twoGisUrl,
  sameAs: [site.instagramUrl, site.twoGisUrl],
  ...(site.isTestNumber ? {} : { telephone: `+${site.whatsappNumber}` }),
})

/** Теги для <head>: собираются для каждого языка при сборке (scripts/prerender.mjs). */
export function headTags(lang: Lang) {
  const title = escape(pageTitle(lang))
  const description = escape(
    translate(
      lang,
      'Сыр, мясо, бакалея, овощи и заморозка по оптовым ценам от 1 единицы. Маркет «Сырный» в Оше, ул. Алайская, 35А. Доставка по городу, заказ в WhatsApp.',
    ),
  )
  const url = site.url + langPath(lang)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...languages.map(({ id }) => `<link rel="alternate" hreflang="${id}" href="${site.url}${langPath(id)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site.url}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(translate(lang, site.name))}" />`,
    `<meta property="og:locale" content="${locales[lang]}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(storeData(lang)).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}
