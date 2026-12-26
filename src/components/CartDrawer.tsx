import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CartEntry } from '../types';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatSom,
} from '../utils/format';

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onChangeQty: (productId: string, delta: number) => void;
  onOpenCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onChangeQty,
  onOpenCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const totalRetail = items.reduce(
    (sum, item) => sum + item.product.retailPrice * item.qty,
    0,
  );
  const totalWholesale = items.reduce(
    (sum, item) => sum + item.product.wholesalePrice * item.qty,
    0,
  );

  const whatsappHref =
    items.length > 0 ? buildWhatsAppUrl(buildCartWhatsAppMessage(items)) : '#';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-graphite-ink/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="w-full max-w-md h-full bg-light-surface-container-lowest border-l border-light-outline-variant p-gutter-lg shadow-xl flex flex-col justify-between gap-gutter-lg overflow-y-auto sm:rounded-l-xl"
      >
        <div>
          <header className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
            <h2
              id="cart-drawer-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              Ваш список заказа
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть корзину"
              className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <div className="py-gutter-md flex flex-col gap-gutter-sm">
            {items.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-gutter-xl text-center">
                Корзина пока пуста. Добавьте товары из каталога.
              </p>
            ) : (
              items.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-sm"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-light-on-surface truncate">
                      {product.cartName}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {formatSom(product.retailPrice)} (опт{' '}
                      {formatSom(product.wholesalePrice)})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onChangeQty(product.id, -1)}
                      aria-label={`Уменьшить количество ${product.name}`}
                      className="w-8 h-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg flex items-center justify-center hover:bg-light-surface-container transition-colors"
                    >
                      −
                    </button>
                    <span className="font-label text-label-md w-6 text-center tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeQty(product.id, 1)}
                      aria-label={`Увеличить количество ${product.name}`}
                      className="w-8 h-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg flex items-center justify-center hover:bg-light-surface-container transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <footer className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between tabular-nums">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Итого (розница):
              </span>
              <span className="font-headline text-headline-md text-light-on-surface">
                {formatSom(totalRetail)}
              </span>
            </div>
            <div className="flex items-baseline justify-between tabular-nums">
              <span className="font-body text-body-sm text-cheese-amber-deep">
                По оптовой цене:
              </span>
              <span className="font-label text-label-lg text-fresh-green">
                {formatSom(totalWholesale)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {items.length > 0 ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-gutter-sm py-3.5 px-gutter-lg rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg hover:bg-fresh-green-deep transition-colors duration-state-change"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Отправить заказ в WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full inline-flex items-center justify-center gap-gutter-sm py-3.5 px-gutter-lg rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg opacity-50 pointer-events-none"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Отправить заказ в WhatsApp</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenCheckout}
              className="w-full inline-flex items-center justify-center gap-gutter-sm py-3 px-gutter-lg rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg hover:bg-cheese-amber-tint transition-colors duration-state-change"
            >
              <span>Оформить заказ</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
