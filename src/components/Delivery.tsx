import { Banknote, CreditCard, QrCode, Wallet } from 'lucide-react'
import { useI18n } from '../i18n'
import { Reveal } from './ui/Reveal'

const steps = [
  {
    title: 'Соберите корзину',
    text: 'Выберите товары в каталоге или запросите полный оптовый прайс-лист в WhatsApp.',
  },
  {
    title: 'Подтвердите в WhatsApp',
    text: 'Менеджер уточнит точный вес и время доставки по вашему адресу в Оше.',
  },
  {
    title: 'Получите заказ',
    text: 'Привезем по г. Ош в день заказа или подготовим к самовывозу с ул. Алайская, 35А.',
  },
]

const zones = [
  { place: 'Центр города и прилегающие районы', time: 'от 1–2 часов' },
  { place: 'Микрорайоны Юго-Восток, Анар, Кулатов', time: 'в день заказа' },
  { place: 'Самовывоз с ул. Алайская, 35А', time: 'Бесплатно' },
]

const payments = [
  { icon: QrCode, label: 'QR-оплата (ELQR)' },
  { icon: CreditCard, label: 'Банковские карты' },
  { icon: Wallet, label: 'Переводы (MBank)' },
  { icon: Banknote, label: 'Наличные' },
]

export function Delivery() {
  const { t } = useI18n()
  return (
    <section id="delivery" className="section">
      <Reveal className="page">
        <h2 className="title-2">{t('Доставка и оплата')}</h2>
        <p className="mt-3 max-w-2xl text-muted">
          {t('Оформляйте заказ за 2 минуты и выбирайте удобный способ получения и оплаты.')}
        </p>

        <ol className="mt-8 grid gap-6 md:mt-10 md:grid-cols-3 md:gap-10">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4 md:flex-col">
              <span
                aria-hidden
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-lg font-extrabold text-brand"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="title-3">{t(title)}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{t(text)}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="title-3">{t('Зоны доставки по городу Ош')}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {zones.map(({ place, time }) => (
                <li key={place} className="flex items-center justify-between gap-6 py-4">
                  <span>{t(place)}</span>
                  <span className="shrink-0 text-[15px] font-semibold text-brand">{t(time)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="title-3">{t('Удобная оплата — включая QR')}</h3>
            <p className="mt-2 text-muted">{t('Оплачивайте на кассе, курьеру или удаленно перед отправкой заказа.')}</p>
            <ul className="mt-5 grid gap-x-6 gap-y-4 min-[420px]:grid-cols-2">
              {payments.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 font-medium">
                  <Icon className="size-6 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
                  {t(label)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
