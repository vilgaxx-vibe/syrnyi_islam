import { categories, type Product } from '../data/products'
import { useI18n } from '../i18n'
import { ProductRow, type ProductItemProps } from './ProductCard'

interface PriceGroupsProps {
  products: Product[]
  itemProps: (product: Product) => ProductItemProps
}

/** Прайс-лист: товары строками, сгруппированные по категориям. */
export function PriceGroups({ products, itemProps }: PriceGroupsProps) {
  const { t } = useI18n()

  return categories
    .map((category) => ({ ...category, items: products.filter((item) => item.category === category.id) }))
    .filter(({ items }) => items.length > 0)
    .map(({ id, label, items }) => (
      <section key={id} className="mb-6 animate-rise break-inside-avoid">
        <h3 className="border-b border-line pb-2 text-sm font-semibold text-brand">{t(label)}</h3>
        <ul className="divide-y divide-line">
          {items.map((product) => (
            <li key={product.id}>
              <ProductRow {...itemProps(product)} />
            </li>
          ))}
        </ul>
      </section>
    ))
}
