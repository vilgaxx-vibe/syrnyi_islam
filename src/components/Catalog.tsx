import { LayoutGrid, List, MessageCircle, Search } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { categories, products, type CategoryId, type Product } from '../data/products'
import { useI18n } from '../i18n'
import { matchesQuery } from '../lib/search'
import { priceQuestionLink } from '../lib/whatsapp'
import { PriceGroups } from './PriceGroups'
import { ProductCard } from './ProductCard'
import { button, input } from './ui/styles'

export type CatalogLayout = 'grid' | 'list'

export interface CatalogActions {
  quantities: Record<string, number>
  onAdd: (product: Product) => void
  onChangeQty: (id: string, delta: number) => void
  onOpenProduct: (product: Product) => void
}

interface CatalogProps extends CatalogActions {
  layout: CatalogLayout
  onLayout: (layout: CatalogLayout) => void
  notice: ReactNode
}

/** Сколько карточек видно сразу во «Всех товарах», чтобы страница не была бесконечной. */
const FIRST_CARDS = 8

const filters: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  ...categories.map(({ id, short }) => ({ id, label: short })),
]
const layouts = [
  { id: 'grid', label: 'Карточки', icon: LayoutGrid },
  { id: 'list', label: 'Список', icon: List },
] as const

export function Catalog({ quantities, onAdd, onChangeQty, onOpenProduct, layout, onLayout, notice }: CatalogProps) {
  const { t } = useI18n()
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)
  const results = useRef<HTMLDivElement>(null)

  const found = products.filter(
    (product) => (filter === 'all' || product.category === filter) && matchesQuery(product, query, t),
  )
  const collapsed = layout === 'grid' && filter === 'all' && !query.trim() && !expanded
  const cards = collapsed ? found.slice(0, FIRST_CARDS) : found
  const nothingFound = found.length === 0

  const itemProps = (product: Product) => ({
    product,
    qty: quantities[product.id] ?? 0,
    onAdd: () => onAdd(product),
    onChangeQty: (delta: number) => onChangeQty(product.id, delta),
    onOpen: () => onOpenProduct(product),
  })

  const chooseFilter = (id: CategoryId | 'all', chip: HTMLElement) => {
    setFilter(id)
    setQuery('')
    const row = chip.parentElement
    row?.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2 })
    // Покупатель пролистал вниз: возвращаем его к началу новой категории.
    if (results.current && results.current.getBoundingClientRect().top < 0) results.current.scrollIntoView()
  }

  const showAll = () => {
    setExpanded(true)
    requestAnimationFrame(() =>
      results.current?.querySelectorAll<HTMLElement>('h3 button')[FIRST_CARDS]?.focus({ preventScroll: true }),
    )
  }

  return (
    <section id="catalog" className="section">
      <div className="page">
        <h2 className="title-2">{t('Каталог и цены')}</h2>
        <p className="mt-3 max-w-2xl text-muted">
          {t('Оптовые цены от 1 единицы. Соберите заказ и отправьте его в WhatsApp.')}
        </p>
        {notice && <div className="mt-6">{notice}</div>}
      </div>

      <div id="price-list" className="mt-2 scroll-mt-0 pt-4">
        <div className="page flex gap-3">
          <label className="relative min-w-0 flex-1 md:max-w-md">
            <span className="sr-only">{t('Найти товар')}</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-500"
              aria-hidden
            />
            <input
              type="search"
              name="price-search"
              autoComplete="off"
              placeholder={t('Найти товар')}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setFilter('all')
              }}
              className={`${input} pl-12`}
            />
          </label>
          <div
            role="group"
            aria-label={t('Вид каталога')}
            className="flex rounded-control border border-gray-400 bg-white p-1 md:ml-auto"
          >
            {layouts.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={layout === id}
                aria-label={t(label)}
                onClick={() => onLayout(id)}
                className="flex min-w-11 items-center justify-center gap-2 rounded-md px-2.5 text-[15px] font-medium transition-[background-color,color,scale] duration-300 ease-smooth active:scale-95 hover:text-brand aria-pressed:bg-brand-soft aria-pressed:text-brand"
              >
                <Icon className="size-5" aria-hidden />
                <span className="hidden md:inline">{t(label)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="sticky top-16 z-20 mt-3 border-b border-line bg-canvas">
          <div className="page px-0! lg:px-8!">
            <div
              role="group"
              aria-label={t('Категории каталога')}
              className="no-scrollbar relative flex gap-2 overflow-x-auto scroll-smooth px-4 py-2.5 sm:px-6 lg:px-0"
            >
              {filters.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === filter}
                  onClick={(event) => chooseFilter(id, event.currentTarget)}
                  className="min-h-11 shrink-0 rounded-full border border-line bg-white px-4 text-[15px] font-medium transition-[background-color,border-color,color,scale] duration-300 ease-smooth active:scale-95 hover:border-brand hover:text-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
                >
                  {t(label)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div ref={results} className="page scroll-mt-16 pt-5">
          {layout === 'grid' ? (
            <ul key={filter} className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {cards.map((product, index) => (
                <li
                  key={product.id}
                  className="animate-rise"
                  style={{ animationDelay: `${(index % FIRST_CARDS) * 45}ms` }}
                >
                  <ProductCard {...itemProps(product)} />
                </li>
              ))}
            </ul>
          ) : (
            <div key={filter} className="animate-rise gap-x-14 lg:columns-2">
              <PriceGroups products={found} itemProps={itemProps} />
            </div>
          )}

          {collapsed && found.length > FIRST_CARDS && (
            <div className="mt-6 text-center">
              <button type="button" onClick={showAll} className={`${button.secondary} max-sm:w-full`}>
                {t('Показать все товары ({n})', { n: found.length })}
              </button>
            </div>
          )}

          <div
            className={`flex flex-col gap-4 rounded-card bg-subtle p-5 md:flex-row md:items-center md:justify-between md:gap-8 ${nothingFound ? '' : 'mt-8'}`}
          >
            <div role="status" className="min-w-0">
              <p className="font-semibold wrap-anywhere">
                {nothingFound ? t('«{query}» нет в каталоге', { query: query.trim() }) : t('Не нашли нужный товар?')}
              </p>
              <p className="mt-1 text-muted">{t('Напишите продавцу: он подскажет цену и наличие.')}</p>
            </div>
            <a
              href={priceQuestionLink(nothingFound ? query : '')}
              target="_blank"
              rel="noopener noreferrer"
              className={`${nothingFound ? button.primary : button.secondary} shrink-0`}
            >
              <MessageCircle className="size-5" aria-hidden />
              {t('Написать продавцу')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
