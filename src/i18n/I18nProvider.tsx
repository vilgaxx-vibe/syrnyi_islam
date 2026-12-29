import { useEffect, useState, type ReactNode } from 'react'
import { LANG_KEY, writeSaved } from '../lib/storage'
import { pageTitle } from '../seo'
import { createI18n, I18nContext, type Lang } from '.'
import { showLangInUrl } from './route'

export function I18nProvider({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
  const [lang, setLang] = useState(initialLang)
  const i18n = createI18n(lang, setLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = pageTitle(lang)
    showLangInUrl(lang)
    writeSaved(LANG_KEY, lang)
    // После «Назад» адрес может быть от прежнего языка: возвращаем текущий.
    const onPopState = () => showLangInUrl(lang)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [lang])

  return <I18nContext value={i18n}>{children}</I18nContext>
}
