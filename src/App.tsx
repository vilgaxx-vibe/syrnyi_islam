import { useEffect, useRef, useState } from 'react'
import { CallbackDialog } from './components/CallbackDialog'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutDialog } from './components/CheckoutDialog'
import { CookieBanner } from './components/CookieBanner'
import { CookieSettings } from './components/CookieSettings'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HomePage } from './components/HomePage'
import { HorecaPage } from './components/HorecaPage'
import { LegalPage } from './components/LegalPage'
import { Toast } from './components/Toast'
import type { Navigate, View } from './components/navigation'
import type { Product } from './data/products'
import { useI18n } from './i18n'
import { ClosingContext, exitDelay } from './lib/motion'
import { readConsent, saveConsent, type Consent } from './lib/storage'
import { useCart } from './lib/useCart'

type Overlay = 'cart' | 'checkout' | 'callback' | 'cookies' | null

export default function App() {
  const { t } = useI18n()
  const [view, setView] = useState<View>('home')
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const [toast, setToast] = useState({ message: '', visible: false })
  const toastTimer = useRef<number | undefined>(undefined)
  const [consent, setConsent] = useState(readConsent)
  const cart = useCart()

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(closeTimer.current)
    },
    [],
  )

  const navigate: Navigate = (nextView, sectionId) => {
    // Внутри страницы прокрутка плавная, при смене страницы мгновенная.
    const behavior: ScrollBehavior = nextView === view ? 'auto' : 'instant'
    setView(nextView)
    // Два кадра: раздел должен успеть появиться после смены страницы.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const section = sectionId && document.getElementById(sectionId)
        if (section) section.scrollIntoView({ behavior })
        else window.scrollTo({ top: 0, behavior })
      }),
    )
  }

  const addToCart = (product: Product) => {
    cart.changeQty(product.id, 1)
    setToast({ message: t('Добавлено: {name}', { name: t(product.name) }), visible: true })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast((current) => ({ ...current, visible: false })), 2500)
  }

  const open = (next: Overlay) => {
    window.clearTimeout(closeTimer.current)
    setClosing(false)
    setOverlay(next)
  }

  // Сначала анимация закрытия, затем окно убирается со страницы.
  const close = () => {
    window.clearTimeout(closeTimer.current)
    setClosing(true)
    closeTimer.current = window.setTimeout(() => {
      setOverlay(null)
      setClosing(false)
    }, exitDelay())
  }

  const chooseCookies = (choice: Consent) => {
    saveConsent(choice)
    setConsent(choice)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        view={view}
        cartCount={cart.count}
        onNavigate={navigate}
        onOpenCallback={() => open('callback')}
        onOpenCart={() => open('cart')}
      />
      {view === 'horeca' ? (
        <HorecaPage onNavigate={navigate} />
      ) : view === 'legal' ? (
        <LegalPage onNavigate={navigate} onOpenCookieSettings={() => open('cookies')} />
      ) : (
        <HomePage
          quantities={cart.quantities}
          onAdd={addToCart}
          onChangeQty={cart.changeQty}
          onNavigate={navigate}
          onOpenCheckout={() => open('checkout')}
        />
      )}
      <Footer onNavigate={navigate} onOpenCookieSettings={() => open('cookies')} />
      <CookieBanner
        visible={!consent && overlay !== 'cookies'}
        onChoose={chooseCookies}
        onOpenSettings={() => open('cookies')}
      />

      <ClosingContext value={closing}>
        {overlay === 'cart' && (
          <CartDrawer
            items={cart.items}
            onChangeQty={cart.changeQty}
            onClose={close}
            onCheckout={() => open('checkout')}
          />
        )}
        {overlay === 'checkout' && (
          <CheckoutDialog
            items={cart.items}
            onChangeQty={cart.changeQty}
            onClear={cart.clear}
            onClose={close}
            onGoToCatalog={() => {
              close()
              navigate('home', 'catalog')
            }}
          />
        )}
        {overlay === 'cookies' && (
          <CookieSettings
            consent={consent}
            onClose={close}
            onSave={(choice) => {
              chooseCookies(choice)
              close()
            }}
            onOpenPolicy={() => {
              close()
              navigate('legal', 'cookies')
            }}
          />
        )}
        {overlay === 'callback' && <CallbackDialog onClose={close} />}
      </ClosingContext>
      <Toast {...toast} onTop={!consent} />
    </div>
  )
}
