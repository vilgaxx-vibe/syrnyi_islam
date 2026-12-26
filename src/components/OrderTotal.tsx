import { useI18n } from '../i18n'
import { useAnimatedNumber } from '../lib/motion'
import { orderTotal, retailTotal, type CartItem } from '../lib/whatsapp'

export function OrderTotal({ items }: { items: CartItem[] }) {
  const { t, price } = useI18n()
  const total = useAnimatedNumber(orderTotal(items))
  const saving = useAnimatedNumber(retailTotal(items) - orderTotal(items))

  return (
    <div className="tabular-nums">
      <div className="flex items-baseline justify-between gap-4">
        <span>{t('Итого по оптовой цене:')}</span>
        <span className="font-display text-2xl font-extrabold whitespace-nowrap">{price(total)}</span>
      </div>
      {saving > 0 && (
        <div className="mt-1 flex items-baseline justify-between gap-4 text-sm text-muted">
          <span>{t('Выгода к розничной цене:')}</span>
          <span className="font-semibold whitespace-nowrap text-brand">{price(saving)}</span>
        </div>
      )}
    </div>
  )
}
