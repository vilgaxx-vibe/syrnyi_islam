import { CartEntry } from '../types';

export const STORE_INFO = {
  name: 'Сырный',
  tagline: 'Опт и розница • Ош',
  address: 'г. Ош, ул. Алайская, 35А (1 этаж)',
  addressShort: 'г. Ош, ул. Алайская, 35А',
  addressLandmark:
    'Ориентир: 1 этаж 10-этажного дома, большая парковка на 80 мест перед магазином',
  schedule: 'Ежедневно с 08:00 до 18:30 без выходных',
  scheduleShort: '08:00 – 18:30',
  instagramHandle: '@syrnyi_market_osh',
  instagramUrl: 'https://instagram.com/syrnyi_market_osh',
  phoneDisplay: '+996 (555) 00-00-00',
  whatsappNumber: '996555000000',
  whatsappUrl: 'https://wa.me/996555000000',
  twoGisUrl: 'https://2gis.kg/osh',
};

export function formatSom(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} сом`;
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildCartWhatsAppMessage(
  items: CartEntry[],
  details?: {
    deliveryMethod?: string;
    paymentMethod?: string;
    name?: string;
    phone?: string;
    address?: string;
  },
): string {
  const lines = ['Здравствуйте! Заказ из маркета «Сырный»:'];
  let total = 0;

  items.forEach(({ product, qty }, idx) => {
    const lineTotal = product.retailPrice * qty;
    total += lineTotal;
    lines.push(`${idx + 1}. ${product.cartName} × ${qty} шт — ${lineTotal} сом`);
  });

  lines.push(`Итого: ${total} сом`);

  if (details?.deliveryMethod) {
    lines.push(`Получение: ${details.deliveryMethod}`);
  }
  if (details?.paymentMethod) {
    lines.push(`Оплата: ${details.paymentMethod}`);
  }
  if (details?.name) {
    lines.push(`Имя: ${details.name}`);
  }
  if (details?.phone) {
    lines.push(`Тел: ${details.phone}`);
  }
  if (details?.address) {
    lines.push(`Адрес: ${details.address}`);
  }

  return lines.join('\n');
}

export function buildHorecaWhatsAppMessage(params: {
  bizType: string;
  company: string;
  name: string;
  phone: string;
  frequency: string;
  categories: string[];
  note?: string;
}): string {
  const cats =
    params.categories.length > 0 ? params.categories.join(', ') : 'Все категории';
  const lines = [
    'Здравствуйте! Запрос оптового прайса (HoReCa):',
    `Формат: ${params.bizType}`,
    `Заведение: ${params.company || 'Не указано'}`,
    `Имя: ${params.name || 'Не указано'}`,
    `Телефон: ${params.phone || 'Не указан'}`,
    `Частота: ${params.frequency}`,
    `Категории: ${cats}`,
  ];
  if (params.note?.trim()) {
    lines.push(`Комментарий: ${params.note.trim()}`);
  }
  return lines.join('\n');
}
