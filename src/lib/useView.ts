import { useEffect, useRef, useState } from 'react'
import type { Navigate, View } from '../components/navigation'

/** Адреса страниц: их можно открыть по ссылке, а кнопка «Назад» возвращает на главную. */
const hashes: Record<View, string> = { home: '', horeca: '#/business', legal: '#/documents' }

const readView = (): View =>
  window.location.hash === hashes.horeca ? 'horeca' : window.location.hash === hashes.legal ? 'legal' : 'home'

// Два кадра: раздел должен успеть появиться после смены страницы.
const afterRender = (action: () => void) => requestAnimationFrame(() => requestAnimationFrame(action))

export function useView() {
  const [view, setView] = useState<View>(readView)
  const homeScroll = useRef(0)

  useEffect(() => {
    const onPopState = () => {
      const next = readView()
      setView((current) => {
        if (current !== next) {
          const top = next === 'home' ? homeScroll.current : 0
          afterRender(() => window.scrollTo({ top, behavior: 'instant' }))
        }
        return next
      })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate: Navigate = (nextView, sectionId) => {
    // Внутри страницы прокрутка плавная, при смене страницы мгновенная.
    const behavior: ScrollBehavior = nextView === view ? 'auto' : 'instant'
    if (nextView !== view) {
      if (view === 'home') homeScroll.current = window.scrollY
      window.history.pushState(null, '', hashes[nextView] || window.location.pathname)
      setView(nextView)
    }
    afterRender(() => {
      const section = sectionId && document.getElementById(sectionId)
      if (section) section.scrollIntoView({ behavior })
      else window.scrollTo({ top: 0, behavior })
    })
  }

  return { view, navigate }
}
