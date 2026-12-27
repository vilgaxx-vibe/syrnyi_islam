import { Check, MapPin, Truck } from 'lucide-react'
import { useI18n } from '../i18n'
import { images } from '../data/images'
import { site } from '../data/site'
import { SafeImage } from './ui/SafeImage'
import { button } from './ui/styles'

export function Hero({ onOpenPriceList }: { onOpenPriceList: () => void }) {
  const { t } = useI18n()
  return (
    <section className="py-8 md:py-16">
      <div className="page grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="flex items-start gap-2 text-sm font-medium text-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            {t('Ош • ул. Алайская, 35А')}
          </p>
          <h1 className="title-1 mt-4">{t('Свежие продукты по оптовым ценам в Оше — в розницу и для бизнеса')}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {t(
              'Молочные и мясные продукты, бакалея, заморозка, овощи и фрукты для дома, кафе и ресторанов. Покупайте от 1 единицы по оптовому прайсу с быстрой доставкой по городу Ош или забирайте самовывозом.',
            )}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#catalog" className={`${button.primary} sm:px-8`}>
              {t('Смотреть каталог')}
            </a>
            <a href="#price-list" onClick={onOpenPriceList} className={button.secondary}>
              {t('Прайс для кафе и опта')}
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {['Без минимальной суммы', 'Халал-продукция и свежие поставки'].map((text) => (
              <li key={text} className="flex items-center gap-2">
                <Check className="size-4 text-brand" aria-hidden />
                {t(text)}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SafeImage
            eager
            src={images.hero}
            alt={t('Ассортимент свежих сыров, мясной гастрономии и продуктов в маркете Сырный')}
            className="aspect-[4/3] w-full rounded-card"
          />
          <div className="mt-4 flex items-center gap-3">
            <Truck className="size-6 shrink-0 text-brand" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t('Сборка заказа за 30 минут')}</p>
              <p className="text-sm text-muted">{t('Доставка по Ошу в день обращения')}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold whitespace-nowrap">{site.scheduleShort}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
