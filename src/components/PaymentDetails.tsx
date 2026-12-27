import { Check, Copy, Download } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { payment } from '../data/company'
import { paymentMethods } from '../data/options'
import { useI18n } from '../i18n'
import { button } from './ui/styles'

const [QR_METHOD, , , TRANSFER_METHOD] = paymentMethods

const transferRows = [
  { label: 'Получатель', value: payment.recipient },
  { label: 'Банк', value: payment.bank },
  { label: 'Расчётный счёт', value: payment.account },
  { label: 'БИК', value: payment.bik },
  { label: 'Перевод по номеру (MBank)', value: payment.phone },
].filter(({ value }) => value)

const hasTransfer = Boolean(payment.account || payment.phone)

export function QrPayment() {
  const { t } = useI18n()
  if (!payment.qrImage) return <p>{t('QR-код пришлёт менеджер в WhatsApp, когда подтвердит заказ.')}</p>

  return (
    <div className="flex flex-wrap items-center gap-4">
      <img
        src={payment.qrImage}
        alt={t('QR-код для оплаты')}
        width={160}
        height={160}
        className="size-40 rounded-control border border-line bg-white object-contain p-2"
      />
      <div className="min-w-0 flex-1 basis-44">
        <p>{t('Отсканируйте код или сохраните его и откройте в приложении банка.')}</p>
        {payment.recipient && (
          <p className="mt-2 font-semibold">
            {t('Получатель')}: {payment.recipient}
          </p>
        )}
        <a href={payment.qrImage} download className={button.link}>
          <Download className="size-4" aria-hidden />
          {t('Сохранить QR-код')}
        </a>
      </div>
    </div>
  )
}

export function TransferPayment() {
  const { t } = useI18n()
  if (!hasTransfer) return <p>{t('Реквизиты пришлёт менеджер в WhatsApp, когда подтвердит заказ.')}</p>

  return (
    <dl className="divide-y divide-line">
      {transferRows.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-3 py-1.5">
          <div className="min-w-0">
            <dt className="text-sm text-muted">{t(label)}</dt>
            <dd className="font-medium wrap-anywhere">{value}</dd>
          </div>
          <CopyButton label={t(label)} value={value} />
        </div>
      ))}
    </dl>
  )
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Браузер запретил копирование: текст можно выделить вручную.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={button.icon}
      aria-label={copied ? t('Скопировано') : t('Скопировать: {name}', { name: label })}
    >
      {copied ? (
        <Check key="done" className="size-5 animate-pop text-brand" aria-hidden />
      ) : (
        <Copy key="copy" className="size-5" aria-hidden />
      )}
    </button>
  )
}

/** Подсказка под выбранным способом оплаты. Наличные и карта пояснений не требуют. */
export function PaymentHint({ method }: { method: string }) {
  const { t } = useI18n()
  const isQr = method === QR_METHOD
  if (!isQr && method !== TRANSFER_METHOD) return null

  return (
    <div key={method} className="animate-rise rounded-control bg-subtle p-4 text-[15px] leading-relaxed">
      {isQr ? <QrPayment /> : <TransferPayment />}
      {(isQr ? payment.qrImage : hasTransfer) && (
        <p className="mt-2 text-sm text-muted">
          {t('Платите после того, как менеджер подтвердит заказ: сумма может измениться после взвешивания.')}
        </p>
      )}
    </div>
  )
}
