import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { useI18n } from '../../i18n'
import { input } from './styles'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label: string
  value: string
  onValue: (value: string) => void
}

export function TextField({ label, onValue, ...props }: TextFieldProps) {
  return (
    <Field label={label}>
      <input type="text" className={input} onChange={(event) => onValue(event.target.value)} {...props} />
    </Field>
  )
}

const MIN_PHONE_DIGITS = 9

/** Принимает только цифры, пробелы и знаки + ( ) -, короткий номер не даёт отправить. */
export function PhoneField({ label, value, onValue, ...props }: TextFieldProps) {
  const { t } = useI18n()
  const ref = useRef<HTMLInputElement>(null)
  const tooShort = value !== '' && value.replace(/\D/g, '').length < MIN_PHONE_DIGITS
  const error = tooShort ? t('Введите номер полностью: не меньше 9 цифр') : ''

  useEffect(() => ref.current?.setCustomValidity(error), [error])

  return (
    <Field label={label}>
      <input
        ref={ref}
        type="tel"
        name="phone"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+996 (___) __-__-__"
        maxLength={25}
        className={input}
        value={value}
        onChange={(event) => onValue(event.target.value.replace(/[^\d+()\s-]/g, ''))}
        {...props}
      />
    </Field>
  )
}
