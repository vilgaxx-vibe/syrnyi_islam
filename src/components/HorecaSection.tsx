import { ArrowRight, Check } from 'lucide-react'
import { useI18n } from '../i18n'
import { images } from '../data/images'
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
  onOpenPriceList: () => void
  onOpenFullForm: () => void
}

export function HorecaSection({ onOpenPriceList, onOpenFullForm }: HorecaSectionProps) {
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
                'Закрываем ежедневные потребности вашей кухни и торговой точки: сыры, мясо, бакалея, овощи и заморозка по фиксированному оптовому прайсу.',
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
            <div className="mt-7 flex flex-col items-start gap-x-6 gap-y-2 sm:flex-row sm:items-center">
              <a href="#price-list" onClick={onOpenPriceList} className={`${button.secondary} max-sm:w-full`}>
                {t('Открыть прайс-лист')}
              </a>
              <button type="button" onClick={onOpenFullForm} className={`${button.link} text-left`}>
                {t('Подобрать прайс для бизнеса')}
                <ArrowRight className={`${arrow} group-hover/link:translate-x-1`} aria-hidden />
              </button>
            </div>
          </div>
          <SafeImage
            src={images.horecaKitchen}
            alt={t('Повар готовит пиццу с сыром из маркета Сырный')}
            className="aspect-[16/9] w-full rounded-card lg:aspect-[4/3]"
          />
        </Reveal>
      </div>
    </section>
  )
}
