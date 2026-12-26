import { Minus, Plus } from 'lucide-react'
import { useI18n } from '../../i18n'

interface QtyStepperProps {
  name: string
  qty: number
  onChange: (delta: number) => void
  className?: string
}

const control =
  'flex size-11 shrink-0 items-center justify-center rounded-control text-brand transition-[background-color,scale] duration-300 ease-smooth hover:bg-brand-soft active:scale-85'

export function QtyStepper({ name, qty, onChange, className = '' }: QtyStepperProps) {
  const { t } = useI18n()
  return (
    <div className={`flex items-center justify-between rounded-control border border-line bg-white ${className}`}>
      <button
        type="button"
        className={control}
        onClick={() => onChange(-1)}
        aria-label={t('Уменьшить количество: {name}', { name })}
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span key={qty} className="min-w-6 animate-pop text-center font-semibold tabular-nums">
        {qty}
      </span>
      <button
        type="button"
        className={control}
        onClick={() => onChange(1)}
        aria-label={t('Увеличить количество: {name}', { name })}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  )
}
