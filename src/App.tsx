import { useEffect, useRef, useState } from 'react'
import { CallbackDialog } from './components/CallbackDialog'
import { CartDrawer } from './components/CartDrawer'
import type { CatalogActions } from './components/Catalog'
import { CheckoutDialog } from './components/CheckoutDialog'
import { CookieBanner } from './components/CookieBanner'
import { CookieSettings } from './components/CookieSettings'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HomePage } from './components/HomePage'
import { HorecaPage } from './components/HorecaPage'
import { LegalPage } from './components/LegalPage'
import { OrderBar } from './components/OrderBar'
import { ProductDialog } from './components/ProductDialog'
import { RepeatOrder } from './components/RepeatOrder'
import { Toast } from './components/Toast'
import type { Product } from './data/products'
import { useI18n } from './i18n'
import { ClosingContext, exitDelay } from './lib/motion'
import { orderTotal } from './lib/whatsapp'
import { readConsent, saveConsent, type Consent } from './lib/storage'
import { useCart } from './lib/useCart'
import { useView } from './lib/useView'

type Overlay = 'cart' | 'checkout' | 'callback' | 'cookies' | 'product' | null

/** При сборке готовых страниц уведомление о cookie не рисуем: его увидит только новый посетитель. */
const isServer = typeof window === 'undefined'

export default function App() {
  const { t } = useI18n()
  const { view, changed, navigate } = useView()
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const [toast, setToast] = useState({ message: '', visible: false })
  const toastTimer = useRef<number | undefined>(undefined)
  const [consent, setConsent] = useState(readConsent)
  const [product, setProduct] = useState<Product | null>(null)
  const cart = useCart()

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(closeTimer.current)
    },
    [],
  )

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

  const catalog: CatalogActions = {
    quantities: cart.quantities,
    onAdd: addToCart,
    onChangeQty: cart.changeQty,
    onOpenProduct: (next) => {
      setProduct(next)
      open('product')
    },
  }

  const repeatOrder =
    cart.count === 0 && cart.lastOrder ? (
      <RepeatOrder
        order={cart.lastOrder}
        onRepeat={() => {
          cart.repeatOrder()
          open('checkout')
        }}
      />
    ) : null

  // Уведомление о cookie и полоса заказа занимают одно место: сначала выбор cookie.
  const showOrderBar = view !== 'legal' && cart.count > 0 && consent !== null

  return (
    <div className={`flex min-h-dvh flex-col ${showOrderBar ? 'bg-ink pb-20 lg:pb-0' : ''}`}>
      <Header
        view={view}
        cartCount={cart.count}
        onNavigate={navigate}
        onOpenCallback={() => open('callback')}
        onOpenCart={() => open('cart')}
      />
      {view === 'horeca' ? (
        <HorecaPage
          {...catalog}
          notice={repeatOrder}
          items={cart.items}
          onNavigate={navigate}
          onCheckout={() => open('checkout')}
        />
      ) : view === 'legal' ? (
        <LegalPage onNavigate={navigate} onOpenCookieSettings={() => open('cookies')} />
      ) : (
        <HomePage {...catalog} animate={changed} notice={repeatOrder} onNavigate={navigate} />
      )}
      <Footer onNavigate={navigate} onOpenCookieSettings={() => open('cookies')} />
      <CookieBanner
        visible={!isServer && !consent && overlay !== 'cookies'}
        onChoose={chooseCookies}
        onOpenSettings={() => open('cookies')}
      />

      <OrderBar
        visible={showOrderBar}
        count={cart.count}
        total={orderTotal(cart.items)}
        onOpen={() => open('checkout')}
      />

      <ClosingContext value={closing}>
        {overlay === 'product' && product && (
          <ProductDialog
            product={product}
            qty={cart.quantities[product.id] ?? 0}
            onAdd={() => cart.changeQty(product.id, 1)}
            onChangeQty={(delta) => cart.changeQty(product.id, delta)}
            onClose={close}
            onCheckout={() => open('checkout')}
          />
        )}
        {overlay === 'cart' && (
          <CartDrawer
            items={cart.items}
            onChangeQty={cart.changeQty}
            onClose={close}
            onCheckout={() => open('checkout')}
            onSent={cart.rememberOrder}
            notice={repeatOrder}
          />
        )}
        {overlay === 'checkout' && (
          <CheckoutDialog
            items={cart.items}
            onChangeQty={cart.changeQty}
            onClear={cart.clear}
            onSent={cart.rememberOrder}
            notice={repeatOrder}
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
      <Toast {...toast} />
    </div>
  )
}
