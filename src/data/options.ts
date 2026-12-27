import type { CategoryId } from './products'

/** Формат заведения сразу отмечает категории, которые ему обычно нужны. */
export const businessTypes: { label: string; categories: CategoryId[] }[] = [
  { label: 'Кафе / Ресторан', categories: ['cheese', 'meat', 'produce'] },
  { label: 'Пиццерия / Фастфуд', categories: ['cheese', 'meat', 'frozen'] },
  { label: 'Пекарня / Кондитерская', categories: ['cheese', 'grocery'] },
  { label: 'Магазин / Розница', categories: ['cheese', 'meat', 'grocery', 'frozen', 'produce'] },
]

export const paymentMethods = [
  'QR-оплата (ELQR / MBank)',
  'Наличные при получении',
  'Банковская карта',
  'Перевод по реквизитам',
]
