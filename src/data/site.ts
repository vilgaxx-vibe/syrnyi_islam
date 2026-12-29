// Номер для ПРОВЕРКИ, не магазина. Замените обе строки на настоящий номер магазина: он обновится по всему сайту.
const phoneDisplay = '+996 704 890 099'
const whatsappNumber = '996704890099'
// Поставьте false вместе с номером магазина: тогда телефон попадёт и в данные для Google.
const isTestNumber: boolean = true

export const site = {
  /** Адрес сайта без косой черты в конце. Меняется при переезде на свой домен. */
  url: 'https://syrnyiislam.vercel.app',
  name: 'Сырный',
  tagline: 'Опт и розница • Ош',
  address: 'г. Ош, ул. Алайская, 35А (1 этаж)',
  addressShort: 'г. Ош, ул. Алайская, 35А',
  addressLandmark: 'Ориентир: 1 этаж 10-этажного дома',
  opens: '08:00',
  closes: '20:00',
  scheduleShort: '08:00 – 20:00',
  instagramHandle: '@syrnyi_market_osh',
  instagramUrl: 'https://instagram.com/syrnyi_market_osh',
  phoneDisplay,
  whatsappNumber,
  isTestNumber,
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  // Карточка магазина «Сырный» в 2ГИС
  twoGisUrl: 'https://2gis.kg/osh/firm/70000001110681706',
  geo: { lat: 40.539208, lng: 72.801491 },
  // Точка дома Алайская, 35а. По координатам, потому что по тексту Google не находит адрес
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=40.539208%2C72.801491',
}
