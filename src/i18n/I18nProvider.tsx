import { useEffect, useState, type ReactNode } from 'react'
import { LANG_KEY, readSaved, writeSaved } from '../lib/storage'
import { createI18n, I18nContext, languages, type Lang } from '.'

function readLang(): Lang {
  const saved = readSaved(LANG_KEY)
  return languages.find(({ id }) => id === saved)?.id ?? 'ru'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang)
  const i18n = createI18n(lang, setLang)
  const title = i18n.t('Сырный — Оптово-розничный продуктовый маркет в г. Ош')

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title
    writeSaved(LANG_KEY, lang)
  }, [lang, title])

  return <I18nContext value={i18n}>{children}</I18nContext>
}
