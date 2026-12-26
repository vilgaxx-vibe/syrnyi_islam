import { CircleCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '../../i18n'
import { button } from './styles'

interface SentNoticeProps {
  title: string
  text: string
  link: string
  children?: ReactNode
}

export function SentNotice({ title, text, link, children }: SentNoticeProps) {
  const { t } = useI18n()
  return (
    <div role="status" className="flex animate-rise flex-col items-center gap-3 px-5 py-8 text-center sm:px-6">
      <CircleCheck className="size-12 animate-pop text-brand" strokeWidth={1.5} aria-hidden />
      <h3 className="title-3">{title}</h3>
      <p className="max-w-md text-muted">
        {t('Остался один шаг: нажмите «Отправить» в WhatsApp.')} {text}
      </p>
      <a href={link} target="_blank" rel="noopener noreferrer" className={button.link}>
        {t('WhatsApp не открылся? Нажмите сюда')}
      </a>
      {children}
    </div>
  )
}
