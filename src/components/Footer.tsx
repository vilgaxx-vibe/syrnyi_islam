import { useI18n } from '../i18n'
import { site } from '../data/site'
import { Logo } from './Logo'
import { navItems, type Navigate } from './navigation'

const link =
  'inline-flex min-h-11 items-center rounded-control text-left text-gray-200 underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color,opacity] duration-300 hover:text-white hover:decoration-current active:opacity-60 focus-visible:outline-white'

interface FooterProps {
  onNavigate: Navigate
  onOpenCookieSettings: () => void
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const { t } = useI18n()
  return (
    <footer className="bg-ink text-gray-300">
      <div className="page py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-display text-xl font-extrabold text-white">{t(site.name)}</span>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed">
              {t('Оптово-розничный продуктовый маркет в городе Ош. Оптовые цены даже при покупке от 1 единицы.')}
            </p>
          </div>
          <nav aria-label={t('Навигация в подвале')} className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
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
          <div>
            <p>{t(site.address)}</p>
            <p className="mt-1">
              {t('Ежедневно')}: {site.scheduleShort}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-6">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram
              </a>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp
              </a>
              <a href={site.twoGisUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {t('2ГИС')}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 border-t border-white/15 pt-4 text-sm">
          <button type="button" onClick={() => onNavigate('legal', 'company')} className={link}>
            {t('Реквизиты компании')}
          </button>
          <button type="button" onClick={() => onNavigate('legal', 'cookies')} className={link}>
            {t('Файлы cookie')}
          </button>
          <button type="button" onClick={onOpenCookieSettings} className={link}>
            {t('Настройки cookie')}
          </button>
        </div>
        <div className="mt-3 flex flex-col gap-2 text-sm sm:flex-row sm:justify-between">
          <span>{t('© 2026 Маркет «Сырный», г. Ош')}</span>
          <span>{t('Наличные • Карты • Переводы • QR-оплата')}</span>
        </div>
      </div>
    </footer>
  )
}
