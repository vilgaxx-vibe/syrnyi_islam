import { MessageCircle } from 'lucide-react'
import type { Product } from '../data/products'
import { useI18n } from '../i18n'
import { restockLink, whatsappLink } from '../lib/whatsapp'
import { AddToCart } from './AddToCart'
import { Dialog } from './ui/Dialog'
import { SafeImage } from './ui/SafeImage'
import { button } from './ui/styles'

interface ProductDialogProps {
  product: Product
  qty: number
  onAdd: () => void
  onChangeQty: (delta: number) => void
  onClose: () => void
  onCheckout: () => void
}

export function ProductDialog({ product, qty, onAdd, onChangeQty, onClose, onCheckout }: ProductDialogProps) {
  const { t, price } = useI18n()
  const name = t(product.name)

  return (
    <Dialog title={name} description={t(product.pack)} onClose={onClose}>
      <div className="overflow-y-auto">
        <SafeImage eager src={product.image} alt={t(product.imageAlt)} className="aspect-[4/3] w-full" />
        <div className="p-5 sm:p-6">
          <p className="leading-relaxed">{t(product.description)}</p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 tabular-nums">
            <p className="font-display text-3xl font-extrabold">{price(product.wholesalePrice)}</p>
            <p className="text-muted">
              {t('розница:')} {price(product.retailPrice)}
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <AddToCart name={name} qty={qty} outOfStock={product.outOfStock} onAdd={onAdd} onChangeQty={onChangeQty} />
            {qty > 0 && !product.outOfStock && (
              <button type="button" onClick={onCheckout} className={`${button.primary} w-full animate-rise`}>
                {t('Оформить заказ')}
              </button>
            )}
            <a
              href={product.outOfStock ? restockLink(product) : whatsappLink(product.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button.link} justify-center`}
            >
              <MessageCircle className="size-4" aria-hidden />
              {product.outOfStock ? t('Спросить, когда появится') : t('Заказать в WhatsApp')}
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  )
}
