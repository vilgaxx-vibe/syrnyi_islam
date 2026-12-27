import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { useAnimatedNumber } from '../lib/motion'

interface OrderBarProps {
  visible: boolean
  count: number
  total: number
  onOpen: () => void
}

/** Сумма заказа внизу экрана на телефоне и планшете. */
export function OrderBar({ visible, count, total, onOpen }: OrderBarProps) {
  const { t, price } = useI18n()
  const shownTotal = useAnimatedNumber(total)

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-overlay transition-[translate,visibility] duration-500 ease-smooth lg:hidden ${
        visible ? '' : 'invisible translate-y-full'
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        className="mx-auto flex min-h-13 w-full max-w-xl items-center justify-between gap-3 rounded-control bg-brand px-5 font-semibold text-white transition-[background-color,scale] duration-300 ease-smooth hover:bg-brand-strong active:scale-[0.98]"
      >
        <span className="whitespace-nowrap tabular-nums">
          {t('Товаров: {n}', { n: count })} • {price(shownTotal)}
        </span>
        <span className="flex items-center gap-2 whitespace-nowrap">
          {t('Оформить')}
          <ArrowRight className="size-5" aria-hidden />
        </span>
      </button>
    </div>
  )
}
