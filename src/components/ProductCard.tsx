import { MessageCircle } from 'lucide-react'
import { useRef } from 'react'
import { useI18n } from '../i18n'
import type { Product } from '../data/products'
import { whatsappLink } from '../lib/whatsapp'
import { QtyStepper } from './ui/QtyStepper'
import { SafeImage } from './ui/SafeImage'
import { button, card } from './ui/styles'

interface ProductCardProps {
  product: Product
  qty: number
  onAdd: () => void
  onChangeQty: (delta: number) => void
}

export function ProductCard({ product, qty, onAdd, onChangeQty }: ProductCardProps) {
  const { t, price } = useI18n()
  const name = t(product.name)
  const actions = useRef<HTMLDivElement>(null)

  // Кнопка и счётчик заменяют друг друга: возвращаем фокус, чтобы клавиатура не теряла место.
  const keepFocus = (action: () => void) => {
    action()
    requestAnimationFrame(() => {
      if (document.activeElement === document.body)
        actions.current?.querySelector<HTMLElement>('button:last-of-type')?.focus()
    })
  }

  return (
    <article
      className={`${card} group relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow,translate] duration-500 ease-smooth hover:-translate-y-1 hover:border-gray-300 hover:shadow-card`}
    >
      <SafeImage src={product.image} alt={t(product.imageAlt)} className="aspect-[4/3] w-full" />
      <a
        href={whatsappLink(product.whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Заказать {name} в WhatsApp', { name })}
        title={t('Заказать в WhatsApp')}
        className={`${button.icon} absolute top-2 right-2 bg-white shadow-card`}
      >
        <MessageCircle className="size-5" aria-hidden />
      </a>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-xs text-muted sm:text-sm">{t(product.pack)}</p>
        <h3 className="mt-1 text-[15px] leading-snug font-semibold sm:text-[17px]">{name}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-muted sm:text-sm">{t(product.description)}</p>
        <div className="mt-auto pt-4 tabular-nums">
          <p className="font-display text-xl font-extrabold whitespace-nowrap sm:text-2xl">
            {price(product.wholesalePrice)}
          </p>
          <p className="text-sm text-muted">
            {t('розница:')} <span className="whitespace-nowrap">{price(product.retailPrice)}</span>
          </p>
        </div>
        <div ref={actions} className="mt-3">
          {qty > 0 ? (
            <QtyStepper
              name={name}
              qty={qty}
              onChange={(delta) => keepFocus(() => onChangeQty(delta))}
              className="min-h-12 w-full animate-fade"
            />
          ) : (
            <button
              type="button"
              onClick={() => keepFocus(onAdd)}
              aria-label={t('В корзину: {name}', { name })}
              className={`${button.primary} w-full animate-fade px-2`}
            >
              {t('В корзину')}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
