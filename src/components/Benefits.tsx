import { Tag, Truck, Wallet } from 'lucide-react'
import { useI18n } from '../i18n'

const benefits = [
  {
    icon: Tag,
    title: 'Оптовые цены от 1 единицы',
    text: 'Выгодные цены доступны каждой семье — не нужно брать коробками, чтобы экономить.',
  },
  {
    icon: Truck,
    title: 'Доставка по г. Ош',
    text: 'Быстро привезем продукты домой, в кафе или магазин. Бережная перевозка охлажденных товаров.',
  },
  {
    icon: Wallet,
    title: 'Любые способы оплаты',
    text: 'Наличные, банковские карты, переводы и мгновенная QR-оплата без комиссий.',
  },
]

export function Benefits() {
  const { t } = useI18n()
  return (
    <section aria-label={t('Преимущества')} className="border-y border-line bg-subtle py-8 md:py-10">
      <ul className="page grid gap-5 md:grid-cols-3 md:gap-8">
        {benefits.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
            <div>
              <h2 className="text-[15px] font-semibold">{t(title)}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{t(text)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
