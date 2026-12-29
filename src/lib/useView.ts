import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Navigate, View } from '../components/navigation'

/** Адреса страниц: их можно открыть по ссылке, а кнопка «Назад» возвращает на главную. */
const hashes: Record<View, string> = { home: '', horeca: '#/business', legal: '#/documents' }

function readView(): View {
  // При сборке готовых страниц браузера нет: рисуем главную.
  if (typeof window === 'undefined') return 'home'
  if (window.location.hash === hashes.horeca) return 'horeca'
  return window.location.hash === hashes.legal ? 'legal' : 'home'
}

export function useView() {
  const [view, setView] = useState<View>(readView)
  const shown = useRef(view)
  const homeScroll = useRef(0)
  /** false при первом показе: готовая страница уже на экране, проявлять её заново не нужно. */
  const [changed, setChanged] = useState(false)

  // Страница рисуется сразу (flushSync), поэтому прокрутка попадает точно в нужный раздел.
  const show = (next: View) => {
    if (shown.current === 'home') homeScroll.current = window.scrollY
    shown.current = next
    flushSync(() => {
      setView(next)
      setChanged(true)
    })
  }

  useEffect(() => {
    const onPopState = () => {
      const next = readView()
      if (next === shown.current) return
      const top = next === 'home' ? homeScroll.current : 0
      show(next)
      window.scrollTo({ top, behavior: 'instant' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate: Navigate = (nextView, sectionId) => {
    // Внутри страницы прокрутка плавная, при смене страницы мгновенная.
    const samePage = nextView === shown.current
    if (!samePage) {
      show(nextView)
      window.history.pushState(null, '', hashes[nextView] || window.location.pathname)
    }
    const behavior: ScrollBehavior = samePage ? 'auto' : 'instant'
    const section = sectionId && document.getElementById(sectionId)
    if (section) section.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }

  return { view, changed, navigate }
}
