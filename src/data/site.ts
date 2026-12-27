// Номер для ПРОВЕРКИ, не магазина. Замените обе строки на настоящий номер магазина: он обновится по всему сайту.
const phoneDisplay = '+996 704 890 099'
const whatsappNumber = '996704890099'

export const site = {
  name: 'Сырный',
  tagline: 'Опт и розница • Ош',
  address: 'г. Ош, ул. Алайская, 35А (1 этаж)',
  addressShort: 'г. Ош, ул. Алайская, 35А',
  addressLandmark: 'Ориентир: 1 этаж 10-этажного дома',
  scheduleShort: '08:00 – 20:00',
  instagramHandle: '@syrnyi_market_osh',
  instagramUrl: 'https://instagram.com/syrnyi_market_osh',
  phoneDisplay,
  whatsappNumber,
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  twoGisUrl: `https://2gis.kg/osh/search/${encodeURIComponent('Алайская 35а')}`,
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Ош, ул. Алайская, 35А, Кыргызстан')}`,
}
