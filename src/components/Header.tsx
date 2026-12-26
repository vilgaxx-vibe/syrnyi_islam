import { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  X,
} from 'lucide-react';
import { AppView } from '../types';
import { STORE_INFO } from '../utils/format';

interface HeaderProps {
  view: AppView;
  cartCount: number;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenCallback: () => void;
  onOpenCart: () => void;
}

export function Header({
  view,
  cartCount,
  onNavigate,
  onOpenCallback,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (targetView: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(targetView, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      {/* Top info bar for desktop */}
      <div className="hidden lg:block bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl py-2 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-lg text-light-on-surface-variant font-body text-body-sm">
            <span className="inline-flex items-center gap-gutter-xs">
              <MapPin
                className="w-4 h-4 text-fresh-green shrink-0"
                aria-hidden="true"
              />
              <span>{STORE_INFO.address}</span>
            </span>
            <span className="inline-flex items-center gap-gutter-xs">
              <Clock
                className="w-4 h-4 text-fresh-green shrink-0"
                aria-hidden="true"
              />
              <span>{STORE_INFO.schedule}</span>
            </span>
          </div>
          <div className="flex items-center gap-gutter-md">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface hover:text-fresh-green transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <Camera
                className="w-4 h-4 text-cheese-amber-deep shrink-0"
                aria-hidden="true"
              />
              <span>{STORE_INFO.instagramHandle}</span>
            </a>
            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-fresh-green hover:text-fresh-green-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-3 flex items-center justify-between gap-gutter-md">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green rounded-md"
        >
          <div className="w-10 h-10 rounded-md bg-cheese-amber flex items-center justify-center shadow-sm">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 16.5L13.5 5.5C17.5 6.8 20.5 10.2 21 14.5V18.5C21 19.05 20.55 19.5 20 19.5H4C3.45 19.5 3 19.05 3 18.5V16.5Z"
                fill="#FFFDF8"
                stroke="#2A1700"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="10.5" cy="14.5" r="1.5" fill="#F59E0B" />
              <circle cx="15.5" cy="12" r="1.2" fill="#F59E0B" />
              <circle cx="16.5" cy="16" r="1" fill="#F59E0B" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap">
              {STORE_INFO.name}
            </span>
            <span className="font-label text-label-sm text-fresh-green whitespace-nowrap">
              {STORE_INFO.tagline}
            </span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-gutter-lg"
          aria-label="Основная навигация"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home', 'catalog')}
            className="font-label text-label-lg text-light-on-surface hover:text-fresh-green transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Каталог
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('horeca')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              view === 'horeca'
                ? 'text-fresh-green'
                : 'text-light-on-surface hover:text-fresh-green'
            }`}
          >
            Опт / HoReCa
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'delivery')}
            className="font-label text-label-lg text-light-on-surface hover:text-fresh-green transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Доставка
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'contacts')}
            className="font-label text-label-lg text-light-on-surface hover:text-fresh-green transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Контакты
          </button>
        </nav>

        {/* Header actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {view === 'horeca' ? (
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <ArrowLeft
                className="w-4 h-4 text-fresh-green shrink-0"
                aria-hidden="true"
              />
              <span>На главную</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onOpenCallback}
                className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <Phone
                  className="w-4 h-4 text-fresh-green shrink-0"
                  aria-hidden="true"
                />
                <span>Заказать звонок</span>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Открыть корзину"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-md shadow-sm hover:bg-fresh-green-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Корзина</span>
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-cheese-amber text-on-cheese-amber font-label text-label-sm tabular-nums">
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {view === 'home' && mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleNavClick('home', 'catalog')}
              className="py-2 text-left font-label text-label-lg text-light-on-surface"
            >
              Каталог
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('horeca')}
              className="py-2 text-left font-label text-label-lg text-light-on-surface"
            >
              Опт / HoReCa
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'delivery')}
              className="py-2 text-left font-label text-label-lg text-light-on-surface"
            >
              Доставка
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'contacts')}
              className="py-2 text-left font-label text-label-lg text-light-on-surface"
            >
              Контакты
            </button>
            <div className="pt-2 border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs text-light-on-surface-variant font-body text-body-sm">
                <Clock
                  className="w-4 h-4 text-fresh-green shrink-0"
                  aria-hidden="true"
                />
                <span>Ежедневно 08:00–18:30</span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs py-2.5 px-gutter-sm rounded-md bg-cheese-amber-soft text-on-cheese-amber font-label text-label-md"
                >
                  Instagram
                </a>
                <a
                  href={STORE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs py-2.5 px-gutter-sm rounded-md bg-fresh-green-soft text-fresh-green-deep font-label text-label-md"
                >
                  WhatsApp
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCallback();
                }}
                className="w-full py-2.5 rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg"
              >
                Заказать звонок
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
