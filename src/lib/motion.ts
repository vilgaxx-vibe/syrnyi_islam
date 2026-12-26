import { createContext, useEffect, useRef, useState } from 'react'

/** Длительность исчезновения: совпадает с --exit в index.css. */
const EXIT_MS = 220

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const exitDelay = () => (prefersReducedMotion() ? 0 : EXIT_MS)

/** true, пока окно проигрывает анимацию закрытия. */
export const ClosingContext = createContext(false)

/** Плавно «докручивает» число до нового значения. */
export function useAnimatedNumber(target: number) {
  const [value, setValue] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (from === target) return
    const duration = prefersReducedMotion() ? 0 : 350
    const startedAt = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const progress = duration ? Math.min(Math.max((now - startedAt) / duration, 0), 1) : 1
      current.current = Math.round(from + (target - from) * (1 - (1 - progress) ** 3))
      setValue(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}
