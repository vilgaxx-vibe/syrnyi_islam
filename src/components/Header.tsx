import { Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { useI18n } from '../i18n'
import { site } from '../data/site'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { navItems, type Navigate, type View } from './navigation'
import { button } from './ui/styles'

interface HeaderProps {
  view: View
  cartCount: number
  onNavigate: Navigate
  onOpenCallback: () => void
  onOpenCart: () => void
}

export function Header({ view, cartCount, onNavigate, onOpenCallback, onOpenCart }: HeaderProps) {
  const { t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)

  const go: Navigate = (nextView, section) => {
    setMenuOpen(false)
    onNavigate(nextView, section)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="page flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex min-h-11 items-center gap-3 rounded-control text-left"
        >
          <Logo />
          <span>
            <span className="block font-display text-lg leading-tight font-extrabold">{t(site.name)}</span>
            <span className="hidden text-xs text-muted sm:block">{t(site.tagline)}</span>
          </span>
        </button>

        <nav aria-label={t('Основная навигация')} className="hidden gap-1 xl:flex">
          {navItems.map((item) => {
            const current = view === 'horeca' && item.view === 'horeca'
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.view, item.section)}
                aria-current={current ? 'page' : undefined}
                className={`min-h-11 rounded-control px-3 text-[15px] font-medium whitespace-nowrap transition-[background-color,border-color,color,scale] duration-300 ease-smooth active:scale-95 hover:bg-subtle hover:text-brand ${current ? 'text-brand' : ''}`}
              >
                {t(item.label)}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-1.5 whitespace-nowrap sm:gap-3">
          <button type="button" onClick={onOpenCallback} className={`${button.link} max-md:hidden`}>
            <Phone className="size-4" aria-hidden />
            {t('Заказать звонок')}
          </button>
          <LanguageSwitcher />
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t('Открыть корзину, товаров: {n}', { n: cartCount })}
            className="flex min-h-11 items-center gap-2 rounded-control border border-line bg-white px-3 text-[15px] font-semibold transition-[background-color,border-color,color,scale] duration-300 ease-smooth active:scale-95 hover:border-brand hover:text-brand sm:px-4"
          >
            <ShoppingBag className="size-5" aria-hidden />
            <span className="hidden sm:inline">{t('Корзина')}</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="min-w-6 animate-pop rounded-full bg-brand px-1.5 text-center text-sm leading-6 text-white tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={t(menuOpen ? 'Закрыть меню' : 'Открыть меню')}
            aria-expanded={menuOpen}
            className={`${button.icon} xl:hidden`}
          >
            {menuOpen ? (
              <X key="close" className="size-6 animate-pop" aria-hidden />
            ) : (
              <Menu key="menu" className="size-6 animate-pop" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <div
        inert={!menuOpen}
        className={`absolute inset-x-0 top-full -z-10 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-canvas shadow-card transition-[opacity,translate,visibility] duration-300 ease-smooth xl:hidden ${
          menuOpen ? '' : 'invisible -translate-y-3 opacity-0'
        }`}
      >
        <div className="page py-4">
          <nav aria-label={t('Меню')} className="flex flex-col">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.view, item.section)}
                className="min-h-12 border-b border-line text-left text-lg font-medium transition-[color,padding] duration-300 ease-smooth hover:pl-2 hover:text-brand active:pl-2 active:text-brand"
              >
                {t(item.label)}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className={`${button.secondary} mt-5 w-full`}
            onClick={() => {
              setMenuOpen(false)
              onOpenCallback()
            }}
          >
            <Phone className="size-4" aria-hidden />
            {t('Заказать звонок')}
          </button>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm text-muted">
            <span>
              {t('Ежедневно')} {site.scheduleShort}
            </span>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={button.link}>
              Instagram
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className={button.link}>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
