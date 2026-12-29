import { useState } from 'react'
import { useI18n } from '../i18n'
import type { Consent } from '../lib/storage'
import { Dialog } from './ui/Dialog'
import { button } from './ui/styles'

interface CookieSettingsProps {
  consent: Consent | null
  onSave: (consent: Consent) => void
  onClose: () => void
  onOpenPolicy: () => void
}

export function CookieSettings({ consent, onSave, onClose, onOpenPolicy }: CookieSettingsProps) {
  const { t } = useI18n()
  const [remember, setRemember] = useState(consent?.remember ?? false)

  return (
    <Dialog title={t('Настройки cookie')} onClose={onClose}>
      <form
        className="flex flex-col gap-5 overflow-y-auto p-5 sm:p-6"
        onSubmit={(event) => {
          event.preventDefault()
          onSave({ remember })
        }}
      >
        <div className="divide-y divide-line border-y border-line">
          <div className="flex items-start justify-between gap-5 py-4">
            <div>
              <p className="font-semibold">{t('Необходимые')}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {t('Корзина, заказ и язык, пока открыта вкладка, и ваш выбор в этом окне. Без них сайт не работает.')}
              </p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-brand">{t('Всегда')}</span>
          </div>
          <label className="flex items-start justify-between gap-5 py-4">
            <span>
              <span className="block font-semibold">{t('Запоминать меня')}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {t('Корзина, прошлый заказ и язык сохранятся до следующего посещения.')}
              </span>
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="relative h-7 w-12 shrink-0 appearance-none rounded-full bg-gray-400 transition-colors duration-300 ease-smooth before:absolute before:top-1 before:left-1 before:size-5 before:rounded-full before:bg-white before:transition-[translate] before:duration-300 before:ease-smooth checked:bg-brand checked:before:translate-x-5"
            />
          </label>
        </div>
        <button type="submit" className={`${button.primary} w-full shrink-0`}>
          {t('Сохранить выбор')}
        </button>
        <button type="button" onClick={onOpenPolicy} className={`${button.link} -mt-3 self-center`}>
          {t('Подробнее о cookie')}
        </button>
      </form>
    </Dialog>
  )
}
