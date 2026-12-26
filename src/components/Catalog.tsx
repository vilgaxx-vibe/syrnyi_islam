import { useState } from 'react'
import { useI18n } from '../i18n'
import { categories, products, type CategoryId, type Product } from '../data/products'
import { ProductCard } from './ProductCard'
import { button } from './ui/styles'

interface CatalogProps {
  quantities: Record<string, number>
  onAdd: (product: Product) => void
  onChangeQty: (id: string, delta: number) => void
  onOpenCheckout: () => void
}

export function Catalog({ quantities, onAdd, onChangeQty, onOpenCheckout }: CatalogProps) {
  const { t } = useI18n()
  const [category, setCategory] = useState<CategoryId>('cheese')

  return (
    <section id="catalog" className="section">
      <div className="page">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <h2 className="title-2">{t('Каталог товаров')}</h2>
            <p className="mt-3 max-w-2xl text-muted">
              {t(
                'Оптовые цены от 1 единицы. Выберите категорию, добавьте нужные позиции в корзину и отправьте готовый список в WhatsApp в один клик.',
              )}
            </p>
          </div>
          <button type="button" onClick={onOpenCheckout} className={`${button.link} shrink-0 self-start md:self-auto`}>
            {t('Открыть список заказа')}
          </button>
        </div>

        <div
          role="group"
          aria-label={t('Категории каталога')}
          className="no-scrollbar scroll-smooth -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === category}
              onClick={(event) => {
                setCategory(id)
                event.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest' })
              }}
              className="min-h-11 shrink-0 rounded-full border border-line bg-white px-4 text-[15px] font-medium transition-[background-color,border-color,color,scale] duration-300 ease-smooth active:scale-95 hover:border-brand hover:text-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
            >
              {t(label)}
            </button>
          ))}
        </div>

        <ul key={category} className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products
            .filter((product) => product.category === category)
            .map((product, index) => (
              <li key={product.id} className="animate-rise" style={{ animationDelay: `${index * 60}ms` }}>
                <ProductCard
                  product={product}
                  qty={quantities[product.id] ?? 0}
                  onAdd={() => onAdd(product)}
                  onChangeQty={(delta) => onChangeQty(product.id, delta)}
                />
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
