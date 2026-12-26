import { ArrowLeft, Check } from 'lucide-react'
import { useState } from 'react'
import { useI18n } from '../i18n'
import { images } from '../data/images'
import { businessTypes, horecaCategories, purchaseFrequencies } from '../data/options'
import { site } from '../data/site'
import { horecaLink, openWhatsApp, type HorecaRequest } from '../lib/whatsapp'
import type { Navigate } from './navigation'
import { Field, PhoneField, TextField } from './ui/Field'
import { SafeImage } from './ui/SafeImage'
import { SentNotice } from './ui/SentNotice'
import { arrow, button, card, choice, input } from './ui/styles'

const emptyRequest: HorecaRequest = {
  businessType: businessTypes[0].value,
  categories: [horecaCategories[0]],
  name: '',
  phone: '',
  company: '',
  frequency: purchaseFrequencies[1],
  note: '',
}

const priceIncludes = [
  'Оптовые цены от 1 упаковки и спеццены на объем',
  'Наличие сыров для пиццы, бургеров, роллов и выпечки',
  'Условия доставки по Ошу и оплаты по QR / безналу',
]

export function HorecaPage({ onNavigate }: { onNavigate: Navigate }) {
  const { t } = useI18n()
  const [request, setRequest] = useState(emptyRequest)
  const [sentLink, setSentLink] = useState('')

  const update = (patch: Partial<HorecaRequest>) => setRequest((current) => ({ ...current, ...patch }))
  const toggleCategory = (category: string) =>
    update({
      categories: request.categories.includes(category)
        ? request.categories.filter((item) => item !== category)
        : [...request.categories, category],
    })

  return (
    <main className="flex-1 animate-fade pt-4 pb-14 md:pt-8 md:pb-24">
      <div className="page">
        <button type="button" onClick={() => onNavigate('home')} className={button.link}>
          <ArrowLeft className={`${arrow} group-hover/link:-translate-x-1`} aria-hidden />
          {t('На главную')}
        </button>

        <div className="mt-4 grid items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold text-brand">{t('Отдел для кафе и бизнеса в г. Ош')}</p>
            <h1 className="title-2 mt-3">{t('Запрос оптового прайс-листа для бизнеса')}</h1>
            <p className="mt-4 leading-relaxed text-muted">
              {t(
                'Заполните короткую анкету — мы подберем персональные оптовые цены под ваше заведение и отправим актуальный прайс-лист в WhatsApp за 10 минут.',
              )}
            </p>
            <SafeImage
              eager
              src={images.horecaKitchen}
              alt={t('Поставки продуктов для кафе и ресторанов в Оше')}
              className="mt-7 aspect-[16/9] w-full rounded-card max-lg:hidden"
            />
            <h2 className="mt-7 font-semibold">{t('Что вы получите в прайсе:')}</h2>
            <ul className="mt-3 space-y-2.5">
              {priceIncludes.map((text) => (
                <li key={text} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  {t(text)}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-muted">
              <span className="font-semibold text-ink">{t('Срочный запрос?')}</span> {t('Напишите напрямую менеджеру:')}{' '}
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button.link} whitespace-nowrap`}
              >
                {site.phoneDisplay}
              </a>
            </p>
          </div>

          <div className={`${card} p-5 sm:p-8`}>
            {sentLink ? (
              <SentNotice
                title={t('Заявка готова к отправке')}
                text={t('Менеджер ответит там же и пришлёт прайс.')}
                link={sentLink}
              >
                <div className="flex flex-wrap justify-center gap-3">
                  <button type="button" className={button.primary} onClick={() => onNavigate('home', 'catalog')}>
                    {t('Перейти в каталог')}
                  </button>
                  <button
                    type="button"
                    className={button.secondary}
                    onClick={() => {
                      setRequest(emptyRequest)
                      setSentLink('')
                    }}
                  >
                    {t('Отправить еще одну')}
                  </button>
                </div>
              </SentNotice>
            ) : (
              <form
                className="flex flex-col gap-8"
                onSubmit={(event) => {
                  event.preventDefault()
                  const link = horecaLink(request)
                  openWhatsApp(link)
                  setSentLink(link)
                }}
              >
                <fieldset>
                  <legend className="mb-4 text-lg font-semibold">{t('1. Формат вашего бизнеса')}</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {businessTypes.map(({ label, value }) => (
                      <label key={value} className={choice}>
                        <input
                          type="radio"
                          name="businessType"
                          checked={request.businessType === value}
                          onChange={() => update({ businessType: value })}
                          className="size-4 shrink-0 accent-brand outline-none"
                        />
                        {t(label)}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-4 text-lg font-semibold">{t('2. Какие категории товаров интересуют?')}</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {horecaCategories.map((category) => (
                      <label key={category} className={choice}>
                        <input
                          type="checkbox"
                          checked={request.categories.includes(category)}
                          onChange={() => toggleCategory(category)}
                          className="size-4 shrink-0 accent-brand outline-none"
                        />
                        {t(category)}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-4 text-lg font-semibold">{t('3. Контактные данные')}</legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                      label={t('Ваше имя *')}
                      name="name"
                      autoComplete="name"
                      required
                      placeholder={t('Например, Бектур')}
                      value={request.name}
                      onValue={(name) => update({ name })}
                    />
                    <PhoneField
                      label={t('Телефон / WhatsApp *')}
                      required
                      value={request.phone}
                      onValue={(phone) => update({ phone })}
                    />
                    <TextField
                      label={t('Название заведения *')}
                      name="company"
                      autoComplete="organization"
                      required
                      placeholder={t('Кафе «Алай», Пиццерия...')}
                      value={request.company}
                      onValue={(company) => update({ company })}
                    />
                    <Field label={t('Частота закупок')}>
                      <select
                        name="frequency"
                        className={input}
                        value={request.frequency}
                        onChange={(event) => update({ frequency: event.target.value })}
                      >
                        {purchaseFrequencies.map((option) => (
                          <option key={option} value={option}>
                            {t(option)}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label={t('Комментарий или нужные позиции')}>
                        <textarea
                          name="note"
                          rows={3}
                          className={`${input} py-3`}
                          placeholder={t('Например: интересует моцарелла для пиццы, масло фритюрное и куриное филе')}
                          value={request.note}
                          onChange={(event) => update({ note: event.target.value })}
                        />
                      </Field>
                    </div>
                  </div>
                </fieldset>

                <button type="submit" className={`${button.primary} w-full`}>
                  {t('Получить прайс-лист в WhatsApp')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
