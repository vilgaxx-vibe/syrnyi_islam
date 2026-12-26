import { useI18n } from '../i18n'
import type { Consent } from '../lib/storage'
import { button } from './ui/styles'

interface CookieBannerProps {
  visible: boolean
  onChoose: (consent: Consent) => void
  onOpenSettings: () => void
}

export function CookieBanner({ visible, onChoose, onOpenSettings }: CookieBannerProps) {
  const { t } = useI18n()

  return (
    <section
      aria-label={t('Уведомление о cookie')}
      inert={!visible}
      className={`fixed inset-x-3 bottom-3 z-30 mx-auto max-w-4xl rounded-card border border-line bg-white p-4 shadow-overlay transition-[opacity,translate,visibility] duration-500 ease-smooth sm:p-5 ${
        visible ? '' : 'invisible translate-y-8 opacity-0'
      }`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
        <p className="flex-1 text-sm leading-relaxed">
          {t('Мы используем cookie, чтобы работала корзина и сайт помнил ваш язык. Рекламы и счётчиков нет.')}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
          <button type="button" className={`${button.primary} px-4`} onClick={() => onChoose({ remember: true })}>
            {t('Принять')}
          </button>
          <button
            type="button"
            className={`${button.secondary} px-2 text-sm whitespace-nowrap sm:px-4`}
            onClick={() => onChoose({ remember: false })}
          >
            {t('Только нужные')}
          </button>
          <button
            type="button"
            className={`${button.link} justify-center max-sm:col-span-2 sm:px-3`}
            onClick={onOpenSettings}
          >
            {t('Настроить')}
          </button>
        </div>
      </div>
    </section>
  )
}
