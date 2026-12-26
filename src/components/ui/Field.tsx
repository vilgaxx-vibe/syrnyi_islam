import type { InputHTMLAttributes, ReactNode } from 'react'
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

export function PhoneField(props: TextFieldProps) {
  return (
    <TextField
      type="tel"
      name="phone"
      inputMode="tel"
      autoComplete="tel"
      placeholder="+996 (___) __-__-__"
      {...props}
    />
  )
}
