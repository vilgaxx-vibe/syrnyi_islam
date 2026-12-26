import { AppView } from '../types';
import { STORE_INFO } from '../utils/format';

interface FooterProps {
  compact?: boolean;
  onNavigate?: (view: AppView, sectionId?: string) => void;
}

export function Footer({ compact = false, onNavigate }: FooterProps) {
  if (compact) {
    return (
      <footer className="bg-graphite-ink text-light-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-light-outline">
            <span>
              © 2026 Маркет «Сырный», г. Ош, ул. Алайская, 35А (08:00–18:30)
            </span>
            <span>Наличные • Карты • Переводы • QR-оплата</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-graphite-ink text-light-on-primary py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg pb-gutter-xl border-b border-light-on-surface-variant/40">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-md bg-cheese-amber text-on-cheese-amber flex items-center justify-center font-headline text-title-lg">
                С
              </div>
              <span className="font-headline text-title-lg">{STORE_INFO.name}</span>
            </div>
            <p className="font-body text-body-sm text-light-outline max-w-prose">
              Оптово-розничный продуктовый маркет в городе Ош. Оптовые цены даже при покупке от 1 единицы.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-start gap-gutter-xs">
            <span className="font-label text-label-md text-cheese-amber mb-1">
              Навигация
            </span>
            <button
              type="button"
              onClick={() => onNavigate?.('home', 'catalog')}
              className="font-body text-body-sm text-light-outline hover:text-light-on-primary transition-colors"
            >
              Каталог
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('horeca')}
              className="font-body text-body-sm text-light-outline hover:text-light-on-primary transition-colors"
            >
              Опт / HoReCa
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('home', 'delivery')}
              className="font-body text-body-sm text-light-outline hover:text-light-on-primary transition-colors"
            >
              Доставка и оплата
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('home', 'contacts')}
              className="font-body text-body-sm text-light-outline hover:text-light-on-primary transition-colors"
            >
              Контакты
            </button>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-cheese-amber mb-1">
              Контакты
            </span>
            <span className="font-body text-body-sm text-light-outline">
              {STORE_INFO.address}
            </span>
            <span className="font-body text-body-sm text-light-outline tabular-nums">
              Ежедневно: {STORE_INFO.scheduleShort}
            </span>
            <div className="flex items-center gap-gutter-md pt-2">
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-cheese-amber hover:underline"
              >
                Instagram
              </a>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-fresh-green-soft hover:underline"
              >
                WhatsApp
              </a>
              <a
                href={STORE_INFO.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-light-on-primary hover:underline"
              >
                2ГИС
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-light-outline">
          <span>© 2026 Маркет «Сырный», г. Ош</span>
          <span>Наличные • Карты • Переводы • QR-оплата</span>
        </div>
      </div>
    </footer>
  );
}
