import { CircleCheck } from 'lucide-react'

interface ToastProps {
  message: string
  visible: boolean
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 top-20 z-50 flex justify-center">
      <p
        className={`flex max-w-full items-center gap-3 rounded-control bg-ink px-5 py-3 text-[15px] font-medium text-white shadow-overlay transition-[opacity,translate,visibility] duration-400 ease-smooth ${
          visible ? '' : 'invisible -translate-y-4 opacity-0'
        }`}
      >
        <CircleCheck className="size-5 shrink-0" aria-hidden />
        <span className="min-w-0">{message}</span>
      </p>
    </div>
  )
}
