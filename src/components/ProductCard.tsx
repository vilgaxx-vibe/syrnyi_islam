import type { Product } from '../data/products'
import { useI18n } from '../i18n'
import { AddToCart } from './AddToCart'
import { SafeImage } from './ui/SafeImage'
import { card } from './ui/styles'

export interface ProductItemProps {
  product: Product
  qty: number
  onAdd: () => void
  onChangeQty: (delta: number) => void
  onOpen: () => void
}

/** Нажатие на любое место карточки, кроме кнопок корзины, открывает окно товара. */
const openArea = 'text-left after:absolute after:inset-0 hover:text-brand transition-colors duration-300'

const soldOut = 'opacity-50 grayscale'

export function ProductCard({ product, qty, onAdd, onChangeQty, onOpen }: ProductItemProps) {
  const { t, price } = useI18n()
  const name = t(product.name)

  return (
    <article
      className={`${card} group relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow,translate] duration-500 ease-smooth hover:-translate-y-1 hover:border-gray-300 hover:shadow-card`}
    >
      <SafeImage src={product.image} alt="" className={`aspect-[4/3] w-full ${product.outOfStock ? soldOut : ''}`} />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="text-[15px] leading-snug font-semibold sm:text-[17px]">
          <button type="button" onClick={onOpen} className={openArea}>
            {name}
          </button>
        </h3>
        <p className="mt-1 text-[13px] text-muted sm:text-sm">{t(product.pack)}</p>
        <div className="mt-auto pt-3 tabular-nums">
          <p className="font-display text-xl font-extrabold whitespace-nowrap sm:text-2xl">
            {price(product.wholesalePrice)}
          </p>
          <p className="text-[13px] text-muted sm:text-sm">
            {t('розница:')} <span className="whitespace-nowrap">{price(product.retailPrice)}</span>
          </p>
        </div>
        <div className="relative z-10 mt-3">
          <AddToCart name={name} qty={qty} outOfStock={product.outOfStock} onAdd={onAdd} onChangeQty={onChangeQty} />
        </div>
      </div>
    </article>
  )
}

export function ProductRow({ product, qty, onAdd, onChangeQty, onOpen }: ProductItemProps) {
  const { t, price } = useI18n()
  const name = t(product.name)

  return (
    <div className="group relative flex items-center gap-3 py-3 sm:gap-4">
      <SafeImage
        src={product.image}
        alt=""
        className={`size-12 shrink-0 rounded-control sm:size-14 ${product.outOfStock ? soldOut : ''}`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <div className="min-w-0">
          <button type="button" onClick={onOpen} className={`${openArea} leading-snug font-medium`}>
            {name}
          </button>
          <p className="text-sm text-muted">{t(product.pack)}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-baseline gap-x-2 tabular-nums sm:block sm:text-right">
          <p className="font-bold whitespace-nowrap">{price(product.wholesalePrice)}</p>
          <p className="text-sm whitespace-nowrap text-muted">
            {t('розница')} {price(product.retailPrice)}
          </p>
        </div>
      </div>
      <div className="relative z-10">
        <AddToCart
          compact
          name={name}
          qty={qty}
          outOfStock={product.outOfStock}
          onAdd={onAdd}
          onChangeQty={onChangeQty}
        />
      </div>
    </div>
  )
}
