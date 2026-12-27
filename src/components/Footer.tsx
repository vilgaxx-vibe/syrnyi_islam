import { Clock, MapPin } from 'lucide-react'
import { site } from '../data/site'
import { useI18n } from '../i18n'
import { Logo } from './Logo'
import { navItems, type Navigate } from './navigation'

const link =
  'flex min-h-11 w-full items-center rounded-control text-left leading-snug text-gray-200 underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color,opacity] duration-300 hover:text-white hover:decoration-current active:opacity-60 focus-visible:outline-white'

const social =
  'flex min-h-11 items-center justify-center rounded-control border border-white/20 px-2 text-[15px] font-medium text-white transition-[background-color,border-color,scale] duration-300 ease-smooth hover:border-white/50 hover:bg-white/10 active:scale-95 focus-visible:outline-white'

const heading = 'mb-1 text-sm font-semibold text-white'

interface FooterProps {
  onNavigate: Navigate
  onOpenCookieSettings: () => void
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const { t } = useI18n()

  return (
    <footer className="bg-ink text-[15px] text-gray-300">
      <div className="page pt-10 pb-6 md:pt-14">
        {/* Телефон: магазин и контакты во всю ширину, под ними две ровные колонки ссылок. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-display text-xl font-extrabold text-white">{t(site.name)}</span>
            </div>
            <p className="mt-3 max-w-sm leading-relaxed">
              {t('Оптово-розничный продуктовый маркет в городе Ош. Оптовые цены даже при покупке от 1 единицы.')}
            </p>
          </div>

          <div className="col-span-2 lg:order-last lg:col-span-1">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden />
              {t(site.address)}
            </p>
            <p className="mt-2.5 flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0" aria-hidden />
              {t('Ежедневно')}: {site.scheduleShort}
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2 sm:max-w-sm">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={social}>
                Instagram
              </a>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className={social}>
                WhatsApp
              </a>
              <a href={site.twoGisUrl} target="_blank" rel="noopener noreferrer" className={social}>
                {t('2ГИС')}
              </a>
            </div>
          </div>

          <nav aria-label={t('Навигация в подвале')} className="border-t border-white/15 pt-5 lg:border-0 lg:pt-0">
            <h2 className={heading}>{t('Разделы')}</h2>
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.view, item.section)}
                className={link}
              >
                {t(item.section === 'delivery' ? 'Доставка и оплата' : item.label)}
              </button>
            ))}
          </nav>

          <div className="border-t border-white/15 pt-5 lg:border-0 lg:pt-0">
            <h2 className={heading}>{t('Документы')}</h2>
            <button type="button" onClick={() => onNavigate('legal', 'company')} className={link}>
              {t('Реквизиты')}
            </button>
            <button type="button" onClick={() => onNavigate('legal', 'cookies')} className={link}>
              {t('Файлы cookie')}
            </button>
            <button type="button" onClick={onOpenCookieSettings} className={link}>
              {t('Настройки cookie')}
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-white/15 pt-5 text-sm sm:flex-row sm:justify-between">
          <span>{t('© 2026 Маркет «Сырный», г. Ош')}</span>
          <span>{t('Наличные • Карты • Переводы • QR-оплата')}</span>
        </div>
      </div>
    </footer>
  )
}
