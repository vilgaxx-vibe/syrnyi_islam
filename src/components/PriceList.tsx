import { MessageCircle, Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { useI18n } from '../i18n'
import { categories, products, type Product } from '../data/products'
import { priceQuestionLink } from '../lib/whatsapp'
import { button, card, input } from './ui/styles'

interface PriceListProps {
  quantities: Record<string, number>
  onAdd: (product: Product) => void
}

const normalize = (text: string) => text.toLowerCase().replaceAll('ё', 'е')

export function PriceList({ quantities, onAdd }: PriceListProps) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')

  const words = normalize(query).split(/\s+/).filter(Boolean)
  const groups = categories
    .map((category) => ({
      ...category,
      items: products.filter((product) => {
        if (product.category !== category.id) return false
        const source = [product.name, product.pack, product.description]
        // Ищем и по русскому тексту, и по переводу.
        const text = normalize([...source, ...source.map((part) => t(part))].join(' '))
        return words.every((word) => text.includes(word))
      }),
    }))
    .filter((group) => group.items.length > 0)
  const nothingFound = groups.length === 0

  return (
    <div id="price-list" className={`${card} scroll-mt-4 p-5 sm:p-8`}>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <h3 className="title-3 md:text-2xl">{t('Оптовый прайс-лист')}</h3>
          <p className="mt-2 text-muted">{t('Цены уже здесь. Нажмите «+», чтобы добавить товар в заказ.')}</p>
        </div>
        <label className="relative w-full md:max-w-xs">
          <span className="sr-only">{t('Найти товар в прайсе')}</span>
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
            onChange={(event) => setQuery(event.target.value)}
            className={`${input} pl-12`}
          />
        </label>
      </div>

      <div className="mt-6 gap-x-14 md:mt-8 lg:columns-2">
        {groups.map(({ id, label, items }) => (
          <section key={id} className="mb-6 animate-fade break-inside-avoid md:mb-8">
            <h4 className="border-b border-line pb-2 text-sm font-semibold text-brand">{t(label)}</h4>
            <ul className="divide-y divide-line">
              {items.map((product) => (
                <PriceRow
                  key={product.id}
                  product={product}
                  qty={quantities[product.id] ?? 0}
                  onAdd={() => onAdd(product)}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-control bg-subtle p-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div role="status" className="min-w-0">
          <p className="font-semibold wrap-anywhere">
            {nothingFound ? t('«{query}» нет в прайсе', { query: query.trim() }) : t('Не нашли нужный товар?')}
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
  )
}

function PriceRow({ product, qty, onAdd }: { product: Product; qty: number; onAdd: () => void }) {
  const { t, price } = useI18n()
  const name = t(product.name)

  return (
    <li className="flex items-center gap-3 py-3 sm:gap-5">
      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <div className="min-w-0">
          <p className="leading-snug font-medium">{name}</p>
          <p className="mt-0.5 text-sm text-muted">{t(product.pack)}</p>
        </div>
        <div className="flex shrink-0 items-baseline gap-3 whitespace-nowrap tabular-nums sm:block sm:text-right">
          <p className="font-bold">
            <span className="text-sm font-normal text-muted">{t('опт')} </span>
            {price(product.wholesalePrice)}
          </p>
          <p className="text-sm text-muted sm:mt-0.5">
            {t('розница')} {price(product.retailPrice)}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onAdd}
        aria-label={
          qty > 0 ? t('Добавить ещё: {name}, в корзине {n}', { name, n: qty }) : t('В корзину: {name}', { name })
        }
        className={`flex size-11 shrink-0 items-center justify-center rounded-control border font-semibold tabular-nums transition-[background-color,border-color,color,scale] duration-300 ease-smooth active:scale-85 ${
          qty > 0
            ? 'border-brand bg-brand text-white hover:bg-brand-strong'
            : 'border-line text-brand hover:border-brand hover:bg-brand-soft'
        }`}
      >
        {qty > 0 ? (
          <span key={qty} className="animate-pop">
            {qty}
          </span>
        ) : (
          <Plus className="size-5" aria-hidden />
        )}
      </button>
    </li>
  )
}
