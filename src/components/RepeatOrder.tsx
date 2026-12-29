import { RotateCcw } from 'lucide-react'
import { useI18n } from '../i18n'
import type { LastOrder } from '../lib/useCart'
import { orderTotal } from '../lib/whatsapp'
import { button } from './ui/styles'

/** Прошлый заказ одной кнопкой: по сегодняшним ценам и только из того, что есть в наличии. */
export function RepeatOrder({ order, onRepeat }: { order: LastOrder; onRepeat: () => void }) {
  const { t, price } = useI18n()
  const { items, missing } = order

  return (
    <section
      aria-label={t('Прошлый заказ')}
      className="flex w-full animate-rise flex-col gap-4 rounded-card bg-brand-soft p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-8"
    >
      <div className="min-w-0">
        <p className="font-semibold">
          {t('Прошлый заказ')}: <span className="whitespace-nowrap">{price(orderTotal(items))}</span>
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          {items.map(({ product, qty }) => `${t(product.name)} × ${qty}`).join(', ')}
        </p>
        {missing.length > 0 && (
          <p className="mt-1 text-sm text-danger">
            {t('Сейчас нет: {names}', { names: missing.map((product) => t(product.name)).join(', ') })}
          </p>
        )}
      </div>
      <button type="button" onClick={onRepeat} className={`${button.primary} shrink-0`}>
        <RotateCcw className="size-4" aria-hidden />
        {t('Повторить')}
      </button>
    </section>
  )
}
