import { createContext, use } from 'react'
import { messages } from './messages'

export const languages = [
  { id: 'ru', code: 'RU', name: 'Русский' },
  { id: 'ky', code: 'KG', name: 'Кыргызча' },
  { id: 'en', code: 'EN', name: 'English' },
] as const

export type Lang = (typeof languages)[number]['id']
/** У каждого языка свой адрес: /, /ky/, /en/. */
export const langPath = (lang: Lang) => (lang === 'ru' ? '/' : `/${lang}/`)
type Params = Record<string, string | number>

/** Ключ перевода — сам русский текст. Если перевода нет, показывается русский. */
export function translate(lang: Lang, text: string, params: Params = {}) {
  const entry = lang === 'ru' ? undefined : messages[text]
  const translated = entry ? entry[lang === 'ky' ? 0 : 1] : text
  return translated.replace(/\{(\w+)\}/g, (match, key: string) => String(params[key] ?? match))
}

export function createI18n(lang: Lang, setLang: (lang: Lang) => void) {
  return {
    lang,
    setLang,
    t: (text: string, params?: Params) => translate(lang, text, params),
    price: (value: number) =>
      lang === 'en' ? `${value.toLocaleString('en-US')} som` : `${value.toLocaleString('ru-RU')} сом`,
  }
}

export const I18nContext = createContext(createI18n('ru', () => {}))
export const useI18n = () => use(I18nContext)
