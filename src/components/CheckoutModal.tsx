import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  ShoppingCart,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { PAYMENT_METHODS } from '../data/products';
import { CartEntry, DeliveryMode } from '../types';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatSom,
  STORE_INFO,
} from '../utils/format';
import { SafeImage } from './SafeImage';

interface CheckoutModalProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onChangeQty: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onGoToCatalog: () => void;
}

export function CheckoutModal({
  open,
  items,
  onClose,
  onChangeQty,
  onClearCart,
  onGoToCatalog,
}: CheckoutModalProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [submitted, setSubmitted] = useState(false);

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

  useEffect(() => {
    if (open) {
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const totalRetail = items.reduce(
    (sum, item) => sum + item.product.retailPrice * item.qty,
    0,
  );
  const totalWholesale = items.reduce(
    (sum, item) => sum + item.product.wholesalePrice * item.qty,
    0,
  );

  const deliveryLabel =
    deliveryMode === 'pickup'
      ? 'Самовывоз (ул. Алайская, 35А)'
      : 'Доставка по г. Ош';

  const whatsappHref =
    items.length > 0
      ? buildWhatsAppUrl(
          buildCartWhatsAppMessage(items, {
            deliveryMethod: deliveryLabel,
            paymentMethod,
            name: name.trim() || undefined,
            phone: phone.trim() || undefined,
            address:
              deliveryMode === 'delivery' && address.trim()
                ? address.trim()
                : undefined,
          }),
        )
      : '#';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitted(true);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-surface-container/90 backdrop-blur-[2px] p-gutter-md md:p-gutter-xl overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        className="w-full max-w-5xl my-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <header className="px-gutter-lg py-gutter-md bg-light-surface border-b border-light-outline-variant flex items-center justify-between gap-gutter-md shrink-0">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div className="w-10 h-10 rounded-md bg-cheese-amber text-on-cheese-amber flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h1
                  id="checkout-modal-title"
                  className="font-headline text-title-lg sm:text-headline-md text-light-on-surface"
                >
                  Корзина и оформление заказа
                </h1>
                {!submitted && (
                  <span className="px-2.5 py-0.5 rounded-full bg-fresh-green-soft text-fresh-green-deep font-label text-label-sm tabular-nums whitespace-nowrap">
                    {totalQty} шт
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                Маркет «Сырный» • {STORE_INFO.addressShort}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Вернуться в каталог"
            className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container flex items-center justify-center transition-colors duration-state-change shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Body */}
        {submitted ? (
          <div className="p-gutter-xl flex flex-col items-center text-center gap-gutter-md overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-fresh-green-soft text-fresh-green flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Заказ успешно оформлен!
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Мы уже передали ваш список на сборку. Менеджер свяжется с вами в WhatsApp для подтверждения времени доставки или самовывоза.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-3 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg hover:bg-fresh-green-deep transition-colors"
            >
              Вернуться в маркет «Сырный»
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
            {/* Left column: Items list & summary */}
            <div className="lg:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-lg border-b lg:border-b-0 lg:border-r border-light-outline-variant">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    Выбранные товары
                  </h2>
                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="font-label text-label-md text-light-error hover:underline"
                    >
                      Очистить список
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <div className="p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-gutter-sm">
                    <ShoppingCart
                      className="w-7 h-7 text-light-on-surface-variant"
                      aria-hidden="true"
                    />
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Список заказа пуст. Вернитесь в каталог, чтобы выбрать продукты.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onGoToCatalog();
                      }}
                      className="px-gutter-md py-2 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-md hover:bg-fresh-green-deep transition-colors"
                    >
                      Перейти в каталог
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-gutter-sm">
                    {items.map(({ product, qty }) => (
                      <article
                        key={product.id}
                        className="p-gutter-sm md:p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-md"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-16 h-16 rounded-md object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-headline text-title-md text-light-on-surface">
                            {product.cartName}
                          </h3>
                          <div className="flex flex-wrap items-baseline gap-gutter-sm mt-0.5 tabular-nums">
                            <span className="font-label text-label-md text-fresh-green">
                              {formatSom(product.retailPrice)}
                            </span>
                            <span className="font-body text-body-sm text-cheese-amber-deep">
                              опт: {formatSom(product.wholesalePrice)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onChangeQty(product.id, -1)}
                            aria-label="Уменьшить количество"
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
                            aria-label="Увеличить количество"
                            className="w-8 h-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg flex items-center justify-center hover:bg-light-surface-container transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Summary box */}
              <div className="p-gutter-md rounded-lg bg-cheese-amber-soft border border-cheese-amber-tint flex flex-col gap-gutter-xs tabular-nums">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-body text-body-md text-on-cheese-amber">
                    Сумма по рознице:
                  </span>
                  <span className="font-headline text-headline-md text-on-cheese-amber whitespace-nowrap">
                    {formatSom(totalRetail)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-body text-body-sm text-cheese-amber-deep">
                    По оптовому прайсу (от коробки / HoReCa):
                  </span>
                  <span className="font-label text-label-lg text-fresh-green-deep whitespace-nowrap">
                    {formatSom(totalWholesale)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right column: Delivery details & form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-5 p-gutter-lg bg-light-surface flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Детали получения
                </h2>

                <div
                  className="grid grid-cols-2 gap-gutter-sm"
                  role="radiogroup"
                  aria-label="Способ получения"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={deliveryMode === 'delivery'}
                    onClick={() => setDeliveryMode('delivery')}
                    className={`px-3 py-2.5 rounded-md font-label text-label-md flex items-center justify-center gap-gutter-xs transition-colors duration-state-change whitespace-nowrap ${
                      deliveryMode === 'delivery'
                        ? 'bg-fresh-green text-on-fresh-green'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Доставка по Ошу</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={deliveryMode === 'pickup'}
                    onClick={() => setDeliveryMode('pickup')}
                    className={`px-3 py-2.5 rounded-md font-label text-label-md flex items-center justify-center gap-gutter-xs transition-colors duration-state-change whitespace-nowrap ${
                      deliveryMode === 'pickup'
                        ? 'bg-fresh-green text-on-fresh-green'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Самовывоз</span>
                  </button>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Ваше имя *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Айгуль"
                    className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Телефон / WhatsApp *
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+996 (___) __-__-__"
                    className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                  />
                </label>

                {deliveryMode === 'delivery' ? (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Адрес доставки в г. Ош *
                    </span>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Улица, дом, ориентир"
                      className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                    />
                  </label>
                ) : (
                  <div className="p-3 rounded-md bg-fresh-green-soft text-fresh-green-deep font-body text-body-sm">
                    Забирайте по адресу: г. Ош, ул. Алайская, 35А (бесплатная парковка на 80 мест, 08:00–18:30).
                  </div>
                )}

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Способ оплаты
                  </span>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                  >
                    {PAYMENT_METHODS.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-2">
                {items.length > 0 ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg shadow-sm hover:bg-fresh-green-deep transition-colors duration-state-change"
                  >
                    <MessageCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Отправить заказ в WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg opacity-50 pointer-events-none"
                  >
                    <MessageCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Отправить заказ в WhatsApp</span>
                  </button>
                )}
                <button
                  type="submit"
                  disabled={items.length === 0}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg hover:bg-cheese-amber-tint disabled:opacity-50 disabled:pointer-events-none transition-colors duration-state-change"
                >
                  <span>Оформить заказ</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
