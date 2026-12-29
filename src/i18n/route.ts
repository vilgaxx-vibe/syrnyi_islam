import { LANG_KEY, readSaved } from '../lib/storage'
import { langPath, languages, type Lang } from '.'

/** Адрес важнее сохранённого выбора: ссылка на /en/ всегда открывает английский. */
export function initialLang(): Lang {
  const fromPath = languages.find(({ id }) => id !== 'ru' && window.location.pathname.startsWith(`/${id}`))
  const saved = languages.find(({ id }) => id === readSaved(LANG_KEY))
  return (fromPath ?? saved)?.id ?? 'ru'
}

/** Показывает язык в адресе страницы, не перезагружая её. */
export function showLangInUrl(lang: Lang) {
  const path = langPath(lang)
  if (window.location.pathname !== path) window.history.replaceState(null, '', path + window.location.hash)
}
