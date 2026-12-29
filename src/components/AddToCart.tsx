import { Plus } from 'lucide-react'
import { useRef } from 'react'
import { useI18n } from '../i18n'
import { QtyStepper } from './ui/QtyStepper'
import { button } from './ui/styles'

interface AddToCartProps {
  name: string
  qty: number
  outOfStock?: boolean
  onAdd: () => void
  onChangeQty: (delta: number) => void
  /** Маленькая кнопка «+» для списка вместо широкой «В корзину». */
  compact?: boolean
}

export function AddToCart({ name, qty, outOfStock = false, onAdd, onChangeQty, compact = false }: AddToCartProps) {
  const { t } = useI18n()
  const root = useRef<HTMLDivElement>(null)

  // Кнопка и счётчик заменяют друг друга: возвращаем фокус, чтобы клавиатура не теряла место.
  const keepFocus = (action: () => void) => {
    action()
    requestAnimationFrame(() => {
      const active = document.activeElement
      if (!active || active === document.body || active.tagName === 'DIALOG') {
        root.current?.querySelector<HTMLElement>('button:last-of-type')?.focus()
      }
    })
  }

  if (outOfStock) {
    return (
      <p
        className={
          compact
            ? 'max-w-20 text-right text-sm leading-snug text-muted'
            : 'flex min-h-12 items-center justify-center rounded-control bg-subtle px-2 text-center text-[15px] font-medium text-muted'
        }
      >
        {t('Нет в наличии')}
      </p>
    )
  }

  return (
    <div ref={root} className={compact ? 'shrink-0' : 'w-full'}>
      {qty > 0 ? (
        <QtyStepper
          name={name}
          qty={qty}
          onChange={(delta) => keepFocus(() => onChangeQty(delta))}
          className={`animate-fade ${compact ? '' : 'min-h-12 w-full'}`}
        />
      ) : (
        <button
          type="button"
          onClick={() => keepFocus(onAdd)}
          aria-label={t('В корзину: {name}', { name })}
          className={
            compact
              ? 'flex size-11 animate-fade items-center justify-center rounded-control border border-line bg-white text-brand transition-[background-color,border-color,scale] duration-300 ease-smooth hover:border-brand hover:bg-brand-soft active:scale-85'
              : `${button.primary} w-full animate-fade px-2`
          }
        >
          {compact ? <Plus className="size-5" aria-hidden /> : t('В корзину')}
        </button>
      )}
    </div>
  )
}
