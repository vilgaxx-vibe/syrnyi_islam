import { ArrowRight, Check } from 'lucide-react'
import { useI18n } from '../i18n'
import { images } from '../data/images'
import type { Product } from '../data/products'
import { PriceList } from './PriceList'
import { Reveal } from './ui/Reveal'
import { SafeImage } from './ui/SafeImage'
import { arrow, button } from './ui/styles'

const advantages = [
  'Счета, накладные и полный пакет документов',
  'Доставка по Ошу в день заказа',
  'Пробные образцы сыра для вашей кухни',
  'Персональный менеджер в WhatsApp',
]

interface HorecaSectionProps {
  quantities: Record<string, number>
  onAdd: (product: Product) => void
  onOpenFullForm: () => void
}

export function HorecaSection({ quantities, onAdd, onOpenFullForm }: HorecaSectionProps) {
  const { t } = useI18n()
  return (
    <section id="horeca" className="section bg-subtle">
      <div className="page">
        <Reveal className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold text-brand">{t('Для кафе и бизнеса')}</p>
            <h2 className="title-2 mt-3">{t('Надежные поставки для кафе, ресторанов и магазинов в Оше')}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              {t(
                'Закрываем ежедневные потребности вашей кухни и торговой точки: стабильное качество сыров, соусов, мяса и расходников по фиксированному оптовому прайсу.',
              )}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-x-8">
              {advantages.map((text) => (
                <li key={text} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  {t(text)}
                </li>
              ))}
            </ul>
            <button type="button" onClick={onOpenFullForm} className={`${button.link} mt-4 text-left`}>
              {t('Заполнить анкету для бизнеса')}
              <ArrowRight className={`${arrow} group-hover/link:translate-x-1`} aria-hidden />
            </button>
          </div>
          <SafeImage
            src={images.horecaKitchen}
            alt={t('Повар готовит пиццу с сыром из маркета Сырный')}
            className="aspect-[16/9] w-full rounded-card lg:aspect-[4/3]"
          />
        </Reveal>
        <div className="mt-10 md:mt-14">
          <PriceList quantities={quantities} onAdd={onAdd} />
        </div>
      </div>
    </section>
  )
}
