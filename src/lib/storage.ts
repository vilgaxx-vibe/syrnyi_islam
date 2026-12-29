/**
 * Хранение данных с учётом согласия на cookie.
 * Без согласия данные живут только до закрытия вкладки (sessionStorage),
 * с согласием — запоминаются между посещениями (localStorage).
 * Подключаете счётчик или рекламу? Добавьте в Consent отдельную категорию
 * и включайте код только после согласия.
 */
export interface Consent {
  remember: boolean
}

const CONSENT_KEY = 'syrnyi_cookie_consent'
export const LANG_KEY = 'syrnyi_lang'
export const CART_KEY = 'syrnyi_market_cart_v1'
export const LAST_ORDER_KEY = 'syrnyi_last_order'
const savedKeys = [LANG_KEY, CART_KEY, LAST_ORDER_KEY]

// Хранилище может быть недоступно (приватный режим): сайт должен работать и без него.
function attempt<T>(action: () => T, fallback: T): T {
  try {
    return action()
  } catch {
    return fallback
  }
}

/** null — посетитель ещё не сделал выбор. */
export const readConsent = () =>
  attempt<Consent | null>(() => {
    const saved: unknown = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null')
    if (!saved || typeof saved !== 'object' || !('remember' in saved)) return null
    return { remember: saved.remember === true }
  }, null)

export const readSaved = (key: string) =>
  attempt(() => (readConsent()?.remember ? localStorage.getItem(key) : null) ?? sessionStorage.getItem(key), null)

export const writeSaved = (key: string, value: string) =>
  attempt(() => {
    sessionStorage.setItem(key, value)
    if (readConsent()?.remember) localStorage.setItem(key, value)
  }, undefined)

export const saveConsent = (consent: Consent) =>
  attempt(() => {
    for (const key of savedKeys) {
      const value = readSaved(key)
      if (value !== null) sessionStorage.setItem(key, value)
      if (consent.remember && value !== null) localStorage.setItem(key, value)
      if (!consent.remember) localStorage.removeItem(key)
    }
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent))
  }, undefined)
