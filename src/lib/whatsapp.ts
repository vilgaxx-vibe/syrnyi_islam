import type { Product } from '../data/products'
import { site } from '../data/site'

export interface CartItem {
  product: Product
  qty: number
}

export interface OrderDetails {
  deliveryMethod: string
  paymentMethod: string
  name: string
  phone: string
  address: string
}

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function openWhatsApp(url: string) {
  const opened = window.open(url, '_blank')
  if (opened) opened.opener = null
  else window.location.href = url
}

export const retailTotal = (items: CartItem[]) =>
  items.reduce((sum, { product, qty }) => sum + product.retailPrice * qty, 0)

/** Итог заказа: оптовая цена действует от 1 единицы. */
export const orderTotal = (items: CartItem[]) =>
  items.reduce((sum, { product, qty }) => sum + product.wholesalePrice * qty, 0)

export function orderLink(items: CartItem[], details?: OrderDetails) {
  const lines = ['Здравствуйте! Заказ из маркета «Сырный»:']
  items.forEach(({ product, qty }, index) => {
    lines.push(`${index + 1}. ${product.cartName} × ${qty} шт — ${product.wholesalePrice * qty} сом`)
  })
  lines.push(`Итого по оптовой цене: ${orderTotal(items)} сом`)
  if (details) {
    lines.push(`Получение: ${details.deliveryMethod}`, `Оплата: ${details.paymentMethod}`)
    if (details.name.trim()) lines.push(`Имя: ${details.name.trim()}`)
    if (details.phone.trim()) lines.push(`Тел: ${details.phone.trim()}`)
    if (details.address.trim()) lines.push(`Адрес: ${details.address.trim()}`)
  }
  return whatsappLink(lines.join('\n'))
}

export function callbackLink(name: string, phone: string) {
  return whatsappLink(
    ['Здравствуйте! Перезвоните мне, пожалуйста.', `Имя: ${name.trim()}`, `Телефон: ${phone.trim()}`].join('\n'),
  )
}

export function priceQuestionLink(item: string) {
  return whatsappLink(
    item.trim()
      ? `Здравствуйте! Подскажите, пожалуйста, цену и наличие: ${item.trim()}`
      : 'Здравствуйте! В прайсе на сайте нет нужного товара. Подскажите, пожалуйста, цену и наличие: ',
  )
}

export function missingItemsLink(businessType: string, items: string) {
  return whatsappLink(['Здравствуйте! Не нашли в прайсе на сайте:', items.trim(), `Формат: ${businessType}`].join('\n'))
}

export const restockLink = (product: Product) =>
  whatsappLink(`Здравствуйте! Подскажите, пожалуйста, когда появится: ${product.cartName}`)
