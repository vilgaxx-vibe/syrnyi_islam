import { useEffect, useEffectEvent, useState, type ReactNode } from 'react'
import { exitDelay } from '../../lib/motion'

interface RemovableItemProps {
  qty: number
  onChange: (delta: number) => void
  children: (change: (delta: number) => void) => ReactNode
}

/** Строка корзины: перед удалением последней единицы плавно сворачивается. */
export function RemovableItem({ qty, onChange, children }: RemovableItemProps) {
  const [leaving, setLeaving] = useState(false)
  const remove = useEffectEvent(() => onChange(-qty))

  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(remove, exitDelay())
    return () => window.clearTimeout(timer)
  }, [leaving])

  const change = (delta: number) => {
    if (qty + delta > 0) onChange(delta)
    else setLeaving(true)
  }

  return (
    <li
      inert={leaving}
      className={`grid transition-[grid-template-rows,opacity] duration-(--exit) ease-smooth ${
        leaving ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr]'
      }`}
    >
      <div className="min-h-0 overflow-hidden">{children(change)}</div>
    </li>
  )
}
