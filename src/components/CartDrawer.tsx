import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import { orderLink, type CartItem } from '../lib/whatsapp'
import { OrderTotal } from './OrderTotal'
import { Dialog } from './ui/Dialog'
import { QtyStepper } from './ui/QtyStepper'
import { RemovableItem } from './ui/RemovableItem'
import { button } from './ui/styles'

interface CartDrawerProps {
  items: CartItem[]
  onChangeQty: (id: string, delta: number) => void
  onClose: () => void
  onCheckout: () => void
  onSent: () => void
  notice: ReactNode
}

export function CartDrawer({ items, onChangeQty, onClose, onCheckout, onSent, notice }: CartDrawerProps) {
  const { t, price } = useI18n()
  return (
    <Dialog title={t('Ваш список заказа')} variant="drawer" onClose={onClose}>
      {items.length === 0 ? (
        <div className="flex flex-1 animate-rise flex-col items-center justify-center gap-5 p-6 text-center">
          <p className="text-muted">{t('Корзина пока пуста. Добавьте товары из каталога.')}</p>
          <button type="button" className={button.secondary} onClick={onClose}>
            {t('Продолжить выбор')}
          </button>
          {notice}
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-4 sm:px-5">
            {items.map(({ product, qty }) => (
              <RemovableItem key={product.id} qty={qty} onChange={(delta) => onChangeQty(product.id, delta)}>
                {(change) => (
                  <div className="flex items-center justify-between gap-4 px-1 py-4">
                    <div className="min-w-0">
                      <p className="leading-snug font-medium">{t(product.name)}</p>
                      <p className="mt-1 text-sm text-muted">{t(product.pack)}</p>
                      <p className="text-sm text-muted tabular-nums">
                        {price(product.wholesalePrice)} ({t('розница')} {price(product.retailPrice)})
                      </p>
                    </div>
                    <QtyStepper name={t(product.name)} qty={qty} onChange={change} className="shrink-0" />
                  </div>
                )}
              </RemovableItem>
            ))}
          </ul>
          <footer className="shrink-0 border-t border-line bg-white p-5 sm:px-6">
            <OrderTotal items={items} />
            <button type="button" onClick={onCheckout} className={`${button.primary} mt-5 w-full`}>
              {t('Оформить заказ')}
            </button>
            <a
              href={orderLink(items)}
              onClick={onSent}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button.link} mt-2 w-full justify-center`}
            >
              <MessageCircle className="size-4" aria-hidden />
              {t('Отправить заказ в WhatsApp')}
            </a>
          </footer>
        </>
      )}
    </Dialog>
  )
}
