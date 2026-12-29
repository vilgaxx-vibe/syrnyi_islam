import { ArrowLeft } from 'lucide-react'
import { company } from '../data/company'
import { site } from '../data/site'
import { useI18n } from '../i18n'
import type { Navigate } from './navigation'
import { QrPayment, TransferPayment } from './PaymentDetails'
import { arrow, button, card } from './ui/styles'

const requisites: { label: string; value: string; optional?: boolean }[] = [
  { label: 'Название', value: company.legalName },
  { label: 'ИНН', value: company.inn },
  { label: 'ОКПО', value: company.okpo },
  { label: 'Юридический адрес', value: company.legalAddress },
  { label: 'Руководитель', value: company.director, optional: true },
  { label: 'Эл. почта', value: company.email },
]

const storedItems = [
  {
    name: 'Ваш выбор cookie',
    purpose: 'Чтобы не спрашивать каждый раз',
    term: 'Пока вы не удалите данные сайта',
  },
  {
    name: 'Корзина',
    purpose: 'Чтобы товары не пропали при обновлении страницы',
    term: 'До закрытия вкладки. Если включено «Запоминать меня», до следующих посещений',
  },
  {
    name: 'Прошлый заказ',
    purpose: 'Чтобы повторить его одной кнопкой',
    term: 'До закрытия вкладки. Если включено «Запоминать меня», до следующих посещений',
  },
  {
    name: 'Язык сайта',
    purpose: 'Чтобы сайт открывался на вашем языке',
    term: 'До закрытия вкладки. Если включено «Запоминать меня», до следующих посещений',
  },
]

interface LegalPageProps {
  onNavigate: Navigate
  onOpenCookieSettings: () => void
}

export function LegalPage({ onNavigate, onOpenCookieSettings }: LegalPageProps) {
  const { t } = useI18n()

  return (
    <main className="flex-1 animate-fade pt-4 pb-14 md:pt-8 md:pb-24">
      <div className="page">
        <div className="mx-auto max-w-3xl">
          <button type="button" onClick={() => onNavigate('home')} className={button.link}>
            <ArrowLeft className={`${arrow} group-hover/link:-translate-x-1`} aria-hidden />
            {t('На главную')}
          </button>
          <h1 className="title-2 mt-4">{t('Документы')}</h1>

          <section id="company" className={`${card} mt-8 scroll-mt-4 p-5 sm:p-8`}>
            <h2 className="title-3 md:text-2xl">{t('Реквизиты компании')}</h2>
            <dl className="mt-5 divide-y divide-line border-t border-line">
              {requisites
                .filter(({ value, optional }) => value || !optional)
                .map(({ label, value }) => (
                  <div key={label} className="grid gap-1 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="text-muted">{t(label)}</dt>
                    <dd className={`wrap-anywhere ${value ? 'font-medium' : 'text-muted italic'}`}>
                      {value || t('уточняется')}
                    </dd>
                  </div>
                ))}
              <div className="grid gap-1 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-muted">{t('Адрес магазина')}</dt>
                <dd className="font-medium">{t(site.address)}</dd>
              </div>
              <div className="grid gap-1 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-muted">{t('Телефон')}</dt>
                <dd className="font-medium">{site.phoneDisplay}</dd>
              </div>
            </dl>
          </section>

          <section id="payment" className={`${card} mt-6 scroll-mt-4 p-5 leading-relaxed sm:p-8`}>
            <h2 className="title-3 md:text-2xl">{t('Оплата по QR и переводом')}</h2>
            <div className="mt-5 space-y-5">
              <QrPayment />
              <TransferPayment />
            </div>
          </section>

          <section id="cookies" className={`${card} mt-6 scroll-mt-4 p-5 leading-relaxed sm:p-8`}>
            <h2 className="title-3 md:text-2xl">{t('Файлы cookie')}</h2>
            <p className="mt-4">
              {t(
                'Cookie и похожие данные браузера — это небольшие записи, которые сайт хранит на вашем устройстве. Мы сохраняем только то, что нужно для покупок. Счётчиков посещений и рекламы на сайте нет.',
              )}
            </p>

            <h3 className="mt-7 font-semibold">{t('Что сохраняет сайт')}</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {storedItems.map(({ name, purpose, term }) => (
                <li key={name} className="py-4">
                  <p className="font-medium">{t(name)}</p>
                  <p className="mt-1 text-muted">{t(purpose)}</p>
                  <p className="mt-1 text-sm text-muted">
                    {t('Срок:')} {t(term)}
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-semibold">{t('Имя, телефон и адрес из форм')}</h3>
            <p className="mt-2">
              {t(
                'Сайт их не сохраняет. Они попадают в текст сообщения WhatsApp, и магазин получает их, только когда вы сами нажмёте «Отправить».',
              )}
            </p>

            <h3 className="mt-7 font-semibold">{t('Другие сервисы')}</h3>
            <p className="mt-2">
              {t(
                'Шрифты и картинки хранятся на самом сайте, со сторонних серверов ничего не загружается. WhatsApp, Instagram, 2ГИС и Google Карты открываются по ссылкам и работают по своим правилам.',
              )}
            </p>

            <h3 className="mt-7 font-semibold">{t('Как изменить выбор')}</h3>
            <p className="mt-2">
              {t(
                'Откройте настройки cookie здесь или внизу любой страницы. Удалить данные можно и в настройках браузера.',
              )}
            </p>
            <button type="button" onClick={onOpenCookieSettings} className={`${button.secondary} mt-5 max-sm:w-full`}>
              {t('Настройки cookie')}
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
