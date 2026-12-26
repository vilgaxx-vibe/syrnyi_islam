import { CircleCheck } from 'lucide-react'

interface ToastProps {
  message: string
  visible: boolean
  /** Показать под шапкой, когда низ экрана занят уведомлением о cookie. */
  onTop: boolean
}

export function Toast({ message, visible, onTop }: ToastProps) {
  return (
    <div
      role="status"
      className={`pointer-events-none fixed inset-x-4 z-50 flex justify-center ${onTop ? 'top-20' : 'bottom-4'}`}
    >
      <p
        className={`flex max-w-full items-center gap-3 rounded-control bg-ink px-5 py-3 text-[15px] font-medium text-white shadow-overlay transition-[opacity,translate,visibility] duration-400 ease-smooth ${
          visible ? '' : 'invisible translate-y-6 opacity-0'
        }`}
      >
        <CircleCheck className="size-5 shrink-0" aria-hidden />
        <span className="min-w-0">{message}</span>
      </p>
    </div>
  )
}
