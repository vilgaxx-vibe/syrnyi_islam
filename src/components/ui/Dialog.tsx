import { X } from 'lucide-react'
import { useContext, useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { useI18n } from '../../i18n'
import { ClosingContext } from '../../lib/motion'
import { button } from './styles'

interface DialogProps {
  title: string
  description?: string
  variant?: 'center' | 'wide' | 'drawer'
  onClose: () => void
  children: ReactNode
}

const variants = {
  center: 'm-auto w-[calc(100%-2rem)] max-w-md rounded-card max-h-[calc(100dvh-2rem)]',
  wide: 'm-auto w-[calc(100%-1rem)] max-w-5xl rounded-card max-h-[calc(100dvh-1rem)] sm:w-[calc(100%-3rem)]',
  drawer: 'my-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-md',
}

/** Монтируется только открытым. Фокус, Escape и блокировку фона даёт нативный <dialog>. */
export function Dialog({ title, description, variant = 'center', onClose, children }: DialogProps) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const closing = useContext(ClosingContext)
  const motion =
    variant === 'drawer'
      ? closing
        ? 'animate-slide-out'
        : 'animate-slide-in'
      : closing
        ? 'animate-sink'
        : 'animate-rise'

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-closing={closing || undefined}
      className={`overflow-hidden bg-canvas p-0 text-ink shadow-overlay open:flex ${variants[variant]} ${motion}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={() => {
        // Браузер может закрыть окно сам (повторный Escape): синхронизируем состояние.
        if (!ref.current?.open) onClose()
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex min-h-0 w-full flex-col">
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line py-3 pr-3 pl-5 sm:pl-6">
          <div className="min-w-0 py-2">
            <h2 id={titleId} className="title-3">
              {title}
            </h2>
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          <button type="button" className={button.icon} onClick={onClose} aria-label={t('Закрыть окно')}>
            <X className="size-5" aria-hidden />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
