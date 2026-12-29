import { ArrowLeft, MessageCircle } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { businessTypes } from '../data/options'
import { categories, products, type CategoryId, type Product } from '../data/products'
import { useI18n } from '../i18n'
import { missingItemsLink, openWhatsApp, type CartItem } from '../lib/whatsapp'
import type { CatalogActions } from './Catalog'
import type { Navigate } from './navigation'
import { OrderTotal } from './OrderTotal'
import { PriceGroups } from './PriceGroups'
import { Field } from './ui/Field'
import { arrow, button, card, choice, input } from './ui/styles'

interface HorecaPageProps extends CatalogActions {
  items: CartItem[]
  notice: ReactNode
  onNavigate: Navigate
  onCheckout: () => void
}

/** Подбор прайса: покупатель отмечает категории и сразу видит цены, писать продавцу не нужно. */
export function HorecaPage({
  quantities,
  onAdd,
  onChangeQty,
  onOpenProduct,
  items,
  notice,
  onNavigate,
  onCheckout,
}: HorecaPageProps) {
  const { t } = useI18n()
  const [business, setBusiness] = useState(businessTypes[0])
  const [selected, setSelected] = useState<CategoryId[]>(businessTypes[0].categories)
  const [missing, setMissing] = useState('')

  const found = products.filter((product) => selected.includes(product.category))
  const chooseBusiness = (type: (typeof businessTypes)[number]) => {
    setBusiness(type)
    setSelected(type.categories)
  }
  const toggle = (id: CategoryId) =>
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  const itemProps = (product: Product) => ({
    product,
    qty: quantities[product.id] ?? 0,
    onAdd: () => onAdd(product),
    onChangeQty: (delta: number) => onChangeQty(product.id, delta),
    onOpen: () => onOpenProduct(product),
  })

  return (
    <main className="flex-1 animate-fade bg-canvas pt-4 pb-14 md:pt-8 md:pb-24">
      <div className="page">
        <button type="button" onClick={() => onNavigate('home')} className={button.link}>
          <ArrowLeft className={`${arrow} group-hover/link:-translate-x-1`} aria-hidden />
          {t('На главную')}
        </button>

        <h1 className="title-2 mt-4">{t('Прайс для вашего бизнеса')}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          {t('Отметьте, что вам нужно, и сразу увидите оптовые цены. Товары можно тут же добавить в заказ.')}
        </p>

        {notice && <div className="mt-6">{notice}</div>}

        <div className="mt-6 grid grid-cols-1 items-start gap-8 md:mt-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-12">
          <div className="grid gap-5 lg:gap-7 lg:sticky lg:top-24">
            {/* На телефоне формат выбирается списком, чтобы цены были ближе. */}
            <div className="lg:hidden">
              <Field label={t('1. Формат вашего бизнеса')}>
                <select
                  name="businessTypeSelect"
                  className={input}
                  value={business.label}
                  onChange={(event) => {
                    const type = businessTypes.find(({ label }) => label === event.target.value)
                    if (type) chooseBusiness(type)
                  }}
                >
                  {businessTypes.map(({ label }) => (
                    <option key={label} value={label}>
                      {t(label)}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <fieldset className="max-lg:hidden">
              <legend className="mb-3 font-semibold">{t('1. Формат вашего бизнеса')}</legend>
              <div className="flex flex-wrap gap-2 lg:grid">
                {businessTypes.map((type) => (
                  <label key={type.label} className={`${choice} max-lg:min-h-11 max-lg:gap-2 max-lg:px-3`}>
                    <input
                      type="radio"
                      name="businessType"
                      checked={business === type}
                      onChange={() => chooseBusiness(type)}
                      className="size-4 shrink-0 accent-brand outline-none"
                    />
                    {t(type.label)}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 font-semibold">{t('2. Что вам нужно')}</legend>
              <div className="flex flex-wrap gap-2 lg:grid">
                {categories.map(({ id, short }) => (
                  <label key={id} className={`${choice} max-lg:min-h-11 max-lg:gap-2 max-lg:px-3`}>
                    <input
                      type="checkbox"
                      checked={selected.includes(id)}
                      onChange={() => toggle(id)}
                      className="size-4 shrink-0 accent-brand outline-none"
                    />
                    {t(short)}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <section
            aria-labelledby="business-prices"
            className={`${card} min-w-0 p-5 max-sm:border-0 max-sm:bg-transparent max-sm:p-0 sm:p-8`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id="business-prices" className="title-3 md:text-2xl">
                {t('Ваш прайс-лист')}
              </h2>
              <p role="status" className="text-muted">
                {t('Товаров: {n}', { n: found.length })}
              </p>
            </div>

            <div className="mt-5">
              {found.length > 0 ? (
                <PriceGroups products={found} itemProps={itemProps} />
              ) : (
                <p className="mb-6 animate-rise rounded-control bg-subtle p-5 text-muted">
                  {t('Отметьте хотя бы одну категорию, и здесь появятся цены.')}
                </p>
              )}
            </div>

            {items.length > 0 && (
              <div className="mb-6 animate-rise rounded-control bg-brand-soft p-5">
                <OrderTotal items={items} />
                <button type="button" onClick={onCheckout} className={`${button.primary} mt-4 w-full`}>
                  {t('Оформить заказ')}
                </button>
              </div>
            )}

            <form
              className="border-t border-line pt-6"
              onSubmit={(event) => {
                event.preventDefault()
                openWhatsApp(missingItemsLink(business.label, missing))
              }}
            >
              <h3 className="font-semibold">{t('Нет нужного товара?')}</h3>
              <p className="mt-1 mb-4 text-muted">{t('Напишите продавцу: он подскажет цену и наличие.')}</p>
              <Field label={t('Чего не хватает')}>
                <textarea
                  name="missing"
                  rows={2}
                  required
                  className={`${input} py-3`}
                  placeholder={t('Например: сливки 33%, 10 литров')}
                  value={missing}
                  onChange={(event) => setMissing(event.target.value)}
                />
              </Field>
              <button type="submit" className={`${button.secondary} mt-3 max-sm:w-full`}>
                <MessageCircle className="size-5" aria-hidden />
                {t('Написать продавцу')}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  )
}
