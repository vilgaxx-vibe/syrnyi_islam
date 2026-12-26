import { useState } from 'react'
import { useI18n } from '../i18n'
import { callbackLink, openWhatsApp } from '../lib/whatsapp'
import { Dialog } from './ui/Dialog'
import { PhoneField, TextField } from './ui/Field'
import { SentNotice } from './ui/SentNotice'
import { button } from './ui/styles'

export function CallbackDialog({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [sentLink, setSentLink] = useState('')

  return (
    <Dialog
      title={t('Заказать звонок')}
      description={
        sentLink ? undefined : t('Перезвоним в течение 10 минут и ответим на вопросы по наличию и доставке.')
      }
      onClose={onClose}
    >
      {sentLink ? (
        <SentNotice
          title={t('Заявка готова к отправке')}
          text={t('Менеджер перезвонит по указанному номеру.')}
          link={sentLink}
        >
          <button type="button" className={button.primary} onClick={onClose}>
            {t('Готово')}
          </button>
        </SentNotice>
      ) : (
        <form
          className="flex flex-col gap-4 overflow-y-auto p-5 sm:p-6"
          onSubmit={(event) => {
            event.preventDefault()
            const link = callbackLink(name, phone)
            openWhatsApp(link)
            setSentLink(link)
          }}
        >
          <TextField
            label={t('Ваше имя')}
            name="name"
            autoComplete="name"
            required
            placeholder={t('Например, Азамат')}
            value={name}
            onValue={setName}
          />
          <PhoneField label={t('Телефон или WhatsApp')} required value={phone} onValue={setPhone} />
          <button type="submit" className={`${button.primary} mt-1 w-full shrink-0`}>
            {t('Отправить в WhatsApp')}
          </button>
        </form>
      )}
    </Dialog>
  )
}
