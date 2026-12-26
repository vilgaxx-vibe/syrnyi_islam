import { ChevronDown } from 'lucide-react'
import { languages, useI18n, type Lang } from '../i18n'

/** Видимый короткий код поверх нативного списка: удобно и с телефона, и с клавиатуры. */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()

  return (
    <div className="relative flex min-h-11 items-center gap-1 rounded-control px-2 text-[15px] font-semibold transition-[background-color,color] duration-300 ease-smooth hover:bg-subtle hover:text-brand has-focus-visible:outline-3 has-focus-visible:outline-brand">
      <span key={lang} className="animate-pop" aria-hidden>
        {languages.find(({ id }) => id === lang)?.code}
      </span>
      <ChevronDown className="size-4" aria-hidden />
      <select
        aria-label={t('Язык сайта')}
        value={lang}
        onChange={(event) => setLang(event.target.value as Lang)}
        className="absolute inset-0 size-full appearance-none text-base opacity-0"
      >
        {languages.map(({ id, name }) => (
          <option key={id} value={id} lang={id} className="text-ink">
            {name}
          </option>
        ))}
      </select>
    </div>
  )
}
