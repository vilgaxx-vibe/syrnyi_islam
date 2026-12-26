import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AtSign,
  BadgeCheck,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Map,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  QrCode,
  ReceiptText,
  ScanQrCode,
  Send,
  ShieldCheck,
  ShoppingBasket,
  SquareParking,
  Store,
  Tag,
  Truck,
  Wallet,
} from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CategoryIcon } from './components/CategoryIcon';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { GoogleMapEmbed } from './components/GoogleMapEmbed';
import { Header } from './components/Header';
import { HorecaPage } from './components/HorecaPage';
import { PriceModal } from './components/PriceModal';
import { ProductCard } from './components/ProductCard';
import { SafeImage } from './components/SafeImage';
import { Toast } from './components/Toast';
import { CATEGORIES, IMAGES, PRODUCTS } from './data/products';
import {
  AppView,
  CartEntry,
  CategoryId,
  PriceModalMode,
  Product,
} from './types';
import { STORE_INFO } from './utils/format';

const CART_STORAGE_KEY = 'syrnyi_market_cart_v1';

function loadInitialCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const validIds = new Set(PRODUCTS.map((p) => p.id));
    const next: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (validIds.has(id) && typeof qty === 'number' && qty > 0) {
        next[id] = Math.floor(qty);
      }
    }
    return next;
  } catch {
    return {};
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('cheese');
  const [cart, setCart] = useState<Record<string, number>>(loadInitialCart);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [priceModalOpen, setPriceModalOpen] = useState(false);
  const [priceModalMode, setPriceModalMode] = useState<PriceModalMode>('horeca');

  // Inline HoReCa form state on the landing page
  const [inlineName, setInlineName] = useState('');
  const [inlinePhone, setInlinePhone] = useState('');
  const [inlineCompany, setInlineCompany] = useState('');
  const [inlineSubmitted, setInlineSubmitted] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  const cartEntries: CartEntry[] = useMemo(() => {
    return PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((product) => ({
      product,
      qty: cart[product.id],
    }));
  }, [cart]);

  const totalCartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries],
  );

  const visibleProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      setCart((prev) => ({
        ...prev,
        [product.id]: (prev[product.id] ?? 0) + 1,
      }));
      showToast(`Добавлено: ${product.cartName}`);
    },
    [showToast],
  );

  const handleChangeQty = useCallback((productId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[productId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCart({});
  }, []);

  const handleNavigate = useCallback((targetView: AppView, sectionId?: string) => {
    setView(targetView);
    if (targetView === 'home' && sectionId) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openPriceModal = useCallback((mode: PriceModalMode) => {
    setPriceModalMode(mode);
    setPriceModalOpen(true);
  }, []);

  const handleInlineSubmit = (e: FormEvent) => {
    e.preventDefault();
    setInlineSubmitted(true);
    setInlineName('');
    setInlinePhone('');
    setInlineCompany('');
  };

  const handleOpenCheckoutFromDrawer = () => {
    setCartDrawerOpen(false);
    setCheckoutModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header
        view={view}
        cartCount={totalCartCount}
        onNavigate={handleNavigate}
        onOpenCallback={() => openPriceModal('callback')}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      {view === 'horeca' ? (
        <>
          <HorecaPage onGoToCatalog={() => handleNavigate('home', 'catalog')} />
          <Footer compact />
        </>
      ) : (
        <>
          <main className="flex-1">
            {/* Hero Section */}
            <section className="py-gutter-lg md:py-section-sm lg:py-gutter-xl">
              <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
                  {/* Left column: Offer and CTAs */}
                  <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                    <div className="inline-flex items-center self-start gap-gutter-xs px-3 py-1.5 rounded-full bg-cheese-amber-soft text-on-cheese-amber">
                      <BadgeCheck
                        className="w-4 h-4 text-cheese-amber-deep shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-label text-label-md">
                        Ош • ул. Алайская, 35А • Парковка на 80 мест
                      </span>
                    </div>

                    <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                      Свежие продукты по оптовым ценам в Оше — в розницу и для бизнеса
                    </h1>

                    <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                      Сыры, мясная гастрономия, бакалея, овощи и товары для дома и HoReCa. Покупайте от 1 единицы по оптовому прайсу с быстрой доставкой по городу Ош или забирайте самовывозом.
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-1">
                      <a
                        href="#catalog"
                        className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg shadow-sm hover:bg-cheese-amber-tint active:scale-[0.98] transition-all duration-state-change whitespace-nowrap"
                      >
                        <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Смотреть каталог</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => openPriceModal('horeca')}
                        className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low active:scale-[0.98] transition-all duration-state-change whitespace-nowrap"
                      >
                        <FileText
                          className="w-4 h-4 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span>Прайс для кафе и опта</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm pt-2 text-light-on-surface-variant font-body text-body-sm">
                      <span className="inline-flex items-center gap-gutter-xs">
                        <CheckCircle2
                          className="w-4 h-4 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span>Без минимальной суммы</span>
                      </span>
                      <span className="inline-flex items-center gap-gutter-xs">
                        <CheckCircle2
                          className="w-4 h-4 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span>Халал-продукция и свежие поставки</span>
                      </span>
                    </div>
                  </div>

                  {/* Right column: Hero image card */}
                  <div className="lg:col-span-6">
                    <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low shadow-sm">
                      <SafeImage
                        src={IMAGES.hero}
                        alt="Ассортимент свежих сыров, мясной гастрономии и продуктов в маркете Сырный"
                        className="w-full aspect-[4/3] object-cover"
                      />
                      <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm">
                          <span className="w-9 h-9 rounded-md bg-fresh-green-soft text-fresh-green-deep flex items-center justify-center shrink-0">
                            <Truck className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface">
                              Сборка заказа за 30 минут
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              Доставка по Ошу в день обращения
                            </p>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-cheese-amber-soft text-on-cheese-amber font-label text-label-sm tabular-nums whitespace-nowrap">
                          {STORE_INFO.scheduleShort}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Advantages Section (4 cards) */}
            <section className="py-section-sm bg-light-surface-container-low border-y border-light-outline-variant">
              <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                  <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-sm">
                    <div className="w-11 h-11 rounded-md bg-cheese-amber-soft text-cheese-amber-deep flex items-center justify-center">
                      <Tag className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Оптовые цены от 1 единицы
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Выгодные цены доступны каждой семье — не нужно брать коробками, чтобы экономить.
                    </p>
                  </article>

                  <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-sm">
                    <div className="w-11 h-11 rounded-md bg-fresh-green-soft text-fresh-green-deep flex items-center justify-center">
                      <Truck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Доставка по г. Ош
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Быстро привезем продукты домой, в кафе или магазин. Бережная перевозка охлажденных товаров.
                    </p>
                  </article>

                  <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-sm">
                    <div className="w-11 h-11 rounded-md bg-cheese-amber-soft text-cheese-amber-deep flex items-center justify-center">
                      <SquareParking className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Парковка на 80 мест
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Большая бесплатная парковка прямо перед входом — удобно заезжать и грузить крупные закупки.
                    </p>
                  </article>

                  <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-sm">
                    <div className="w-11 h-11 rounded-md bg-fresh-green-soft text-fresh-green-deep flex items-center justify-center">
                      <QrCode className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Любые способы оплаты
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Наличные, банковские карты, переводы и мгновенная QR-оплата без комиссий.
                    </p>
                  </article>
                </div>
              </div>
            </section>

            {/* Interactive Catalog Section */}
            <section id="catalog" className="py-section-sm md:py-section-lg">
              <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                      Каталог товаров
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                      Выберите категорию, добавьте нужные позиции в корзину и отправьте готовый список в WhatsApp в один клик.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(true)}
                    className="self-start md:self-auto inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-cheese-amber-soft text-on-cheese-amber font-label text-label-md hover:bg-cheese-amber-tint transition-colors duration-state-change whitespace-nowrap"
                  >
                    <ReceiptText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Открыть список заказа</span>
                  </button>
                </div>

                {/* Category tabs */}
                <div
                  role="tablist"
                  aria-label="Категории каталога"
                  className="flex flex-wrap gap-gutter-sm"
                >
                  {CATEGORIES.map((category) => {
                    const isActive = category.id === activeCategory;
                    return (
                      <button
                        key={category.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category.id)}
                        className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                          isActive
                            ? 'bg-fresh-green text-on-fresh-green'
                            : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <CategoryIcon category={category.id} className="w-4 h-4 shrink-0" />
                        <span>{category.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Product grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                  {visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      cartQty={cart[product.id] ?? 0}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* HoReCa & Business Section */}
            <section
              id="horeca"
              className="py-section-sm md:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant"
            >
              <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
                <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Offer and kitchen photo */}
                  <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-md">
                      <span className="inline-flex items-center self-start gap-gutter-xs px-3 py-1 rounded-full bg-fresh-green-soft text-fresh-green-deep font-label text-label-md">
                        Для кафе, ресторанов, пекарен и магазинов
                      </span>
                      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                        Надежные поставки для HoReCa и бизнеса в Оше
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                        Закрываем ежедневные потребности вашей кухни и торговой точки: стабильное качество сыров, соусов, мяса и расходников по фиксированному оптовому прайсу.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-1">
                        <div className="flex items-start gap-gutter-sm">
                          <CheckCircle2
                            className="w-5 h-5 text-fresh-green shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-body text-body-sm text-light-on-surface">
                            Счета, накладные и полный пакет документов
                          </span>
                        </div>
                        <div className="flex items-start gap-gutter-sm">
                          <CheckCircle2
                            className="w-5 h-5 text-fresh-green shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-body text-body-sm text-light-on-surface">
                            Утренний развоз до открытия заведения
                          </span>
                        </div>
                        <div className="flex items-start gap-gutter-sm">
                          <CheckCircle2
                            className="w-5 h-5 text-fresh-green shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-body text-body-sm text-light-on-surface">
                            Пробные образцы сыра для вашей кухни
                          </span>
                        </div>
                        <div className="flex items-start gap-gutter-sm">
                          <CheckCircle2
                            className="w-5 h-5 text-fresh-green shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-body text-body-sm text-light-on-surface">
                            Персональный менеджер в WhatsApp
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavigate('horeca')}
                        className="self-start font-label text-label-md text-fresh-green hover:underline"
                      >
                        Перейти к расширенной анкете для HoReCa →
                      </button>
                    </div>

                    <div className="rounded-lg overflow-hidden border border-light-outline-variant">
                      <SafeImage
                        src={IMAGES.horecaKitchen}
                        alt="Повар готовит пиццу с сыром из маркета Сырный"
                        className="w-full h-56 object-cover"
                      />
                    </div>
                  </div>

                  {/* Right: Inline price request form */}
                  <div className="lg:col-span-5 bg-cheese-amber-soft p-gutter-lg md:p-gutter-xl flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-cheese-amber-tint">
                    <div className="flex flex-col gap-gutter-sm mb-gutter-lg">
                      <h3 className="font-headline text-headline-md text-on-cheese-amber">
                        Получить актуальный прайс-лист
                      </h3>
                      <p className="font-body text-body-sm text-cheese-amber-deep">
                        Оставьте контакты — отправим прайс в WhatsApp в течение 10 минут.
                      </p>
                    </div>

                    <form
                      onSubmit={handleInlineSubmit}
                      className="flex flex-col gap-gutter-md"
                    >
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-on-cheese-amber">
                          Ваше имя
                        </span>
                        <input
                          type="text"
                          required
                          value={inlineName}
                          onChange={(e) => setInlineName(e.target.value)}
                          placeholder="Например, Бектур"
                          className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-on-cheese-amber">
                          Телефон или WhatsApp
                        </span>
                        <div className="relative flex items-center">
                          <Phone
                            className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            type="tel"
                            required
                            inputMode="tel"
                            value={inlinePhone}
                            onChange={(e) => setInlinePhone(e.target.value)}
                            placeholder="+996 (___) __-__-__"
                            className="w-full pl-10 pr-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                          />
                        </div>
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-on-cheese-amber">
                          Название заведения или магазина
                        </span>
                        <input
                          type="text"
                          required
                          value={inlineCompany}
                          onChange={(e) => setInlineCompany(e.target.value)}
                          placeholder="Кафе, пиццерия, пекарня или магазин"
                          className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                        />
                      </label>

                      <button
                        type="submit"
                        className="w-full mt-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg shadow-sm hover:bg-fresh-green-deep transition-colors duration-state-change"
                      >
                        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Отправить заявку на прайс</span>
                      </button>
                    </form>

                    {inlineSubmitted && (
                      <div className="mt-gutter-md p-gutter-md rounded-md bg-fresh-green-soft text-fresh-green-deep font-body text-body-sm">
                        Спасибо! Заявка принята — менеджер отправит прайс-лист в WhatsApp в ближайшее время.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Delivery & Payment Section */}
            <section id="delivery" className="py-section-sm md:py-section-lg">
              <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                    Доставка и оплата
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                    Оформляйте заказ за 2 минуты и выбирайте удобный способ получения и оплаты.
                  </p>
                </div>

                {/* 3 steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-full bg-cheese-amber text-on-cheese-amber font-headline text-title-lg flex items-center justify-center tabular-nums">
                        1
                      </span>
                      <ShoppingBasket
                        className="w-6 h-6 text-light-on-surface-variant"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      Соберите корзину
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Выберите товары в каталоге или запросите полный оптовый прайс-лист в WhatsApp.
                    </p>
                  </div>

                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-full bg-cheese-amber text-on-cheese-amber font-headline text-title-lg flex items-center justify-center tabular-nums">
                        2
                      </span>
                      <ShieldCheck
                        className="w-6 h-6 text-light-on-surface-variant"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      Подтвердите в WhatsApp
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Менеджер уточнит точный вес, оптовую скидку и время доставки по вашему адресу в Оше.
                    </p>
                  </div>

                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-full bg-fresh-green text-on-fresh-green font-headline text-title-lg flex items-center justify-center tabular-nums">
                        3
                      </span>
                      <Truck
                        className="w-6 h-6 text-fresh-green"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      Получите заказ
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Привезем по г. Ош в день заказа или подготовим к самовывозу на парковку ул. Алайская, 35А.
                    </p>
                  </div>
                </div>

                {/* Zones + Payments */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm">
                      <Map className="w-6 h-6 text-fresh-green" aria-hidden="true" />
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        Зоны доставки по городу Ош
                      </h3>
                    </div>
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">
                          Центр города и прилегающие районы
                        </span>
                        <span className="font-label text-label-md text-fresh-green shrink-0 whitespace-nowrap">
                          от 1–2 часов
                        </span>
                      </div>
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">
                          Микрорайоны Юго-Восток, Анар, Кулатов
                        </span>
                        <span className="font-label text-label-md text-fresh-green shrink-0 whitespace-nowrap">
                          в день заказа
                        </span>
                      </div>
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">
                          Самовывоз с ул. Алайская, 35А (парковка 80 мест)
                        </span>
                        <span className="font-label text-label-md text-cheese-amber-deep shrink-0 whitespace-nowrap">
                          Бесплатно
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm">
                      <Banknote
                        className="w-6 h-6 text-fresh-green"
                        aria-hidden="true"
                      />
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        Удобная оплата — включая QR
                      </h3>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Оплачивайте на кассе, курьеру или удаленно перед отправкой заказа.
                    </p>
                    <div className="grid grid-cols-2 gap-gutter-sm">
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-sm">
                        <ScanQrCode
                          className="w-5 h-5 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-light-on-surface">
                          QR-оплата (ELQR)
                        </span>
                      </div>
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-sm">
                        <CreditCard
                          className="w-5 h-5 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-light-on-surface">
                          Банковские карты
                        </span>
                      </div>
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-sm">
                        <Wallet
                          className="w-5 h-5 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-light-on-surface">
                          Переводы (MBank)
                        </span>
                      </div>
                      <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-sm">
                        <Banknote
                          className="w-5 h-5 text-fresh-green shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-light-on-surface">
                          Наличные
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contacts & Map Section */}
            <section
              id="contacts"
              className="py-section-sm md:py-section-lg bg-light-surface-container-low border-t border-light-outline-variant"
            >
              <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
                  {/* Contact info card */}
                  <div className="lg:col-span-5 p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-md">
                      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                        Ждем вас в маркете «Сырный»
                      </h2>

                      <div className="flex flex-col gap-gutter-md pt-1">
                        <div className="flex items-start gap-gutter-sm">
                          <span className="w-10 h-10 rounded-md bg-cheese-amber-soft text-cheese-amber-deep flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface-variant">
                              Адрес
                            </p>
                            <p className="font-headline text-title-lg text-light-on-surface">
                              {STORE_INFO.addressShort}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {STORE_INFO.addressLandmark}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-gutter-sm">
                          <span className="w-10 h-10 rounded-md bg-fresh-green-soft text-fresh-green-deep flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface-variant">
                              График работы
                            </p>
                            <p className="font-headline text-title-lg text-light-on-surface tabular-nums">
                              {STORE_INFO.scheduleShort}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              Ежедневно, без выходных и перерывов
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-gutter-sm">
                          <span className="w-10 h-10 rounded-md bg-cheese-amber-soft text-cheese-amber-deep flex items-center justify-center shrink-0">
                            <AtSign className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface-variant">
                              Связь и соцсети
                            </p>
                            <p className="font-body text-body-md text-light-on-surface">
                              Instagram: {STORE_INFO.instagramHandle}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                              WhatsApp / Тел: {STORE_INFO.phoneDisplay}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-gutter-sm">
                      <a
                        href={STORE_INFO.twoGisUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg hover:bg-fresh-green-deep transition-colors duration-state-change whitespace-nowrap"
                      >
                        <Navigation
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Открыть в 2ГИС</span>
                      </a>
                      <a
                        href={STORE_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg hover:bg-cheese-amber-tint transition-colors duration-state-change whitespace-nowrap"
                      >
                        <MessageCircle
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Google Maps iframe embed */}
                  <GoogleMapEmbed />
                </div>
              </div>
            </section>
          </main>

          <Footer onNavigate={handleNavigate} />
        </>
      )}

      <PriceModal
        open={priceModalOpen}
        mode={priceModalMode}
        onClose={() => setPriceModalOpen(false)}
        onOpenFullHoreca={() => handleNavigate('horeca')}
      />

      <CartDrawer
        open={cartDrawerOpen}
        items={cartEntries}
        onClose={() => setCartDrawerOpen(false)}
        onChangeQty={handleChangeQty}
        onOpenCheckout={handleOpenCheckoutFromDrawer}
      />

      <CheckoutModal
        open={checkoutModalOpen}
        items={cartEntries}
        onClose={() => setCheckoutModalOpen(false)}
        onChangeQty={handleChangeQty}
        onClearCart={handleClearCart}
        onGoToCatalog={() => handleNavigate('home', 'catalog')}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
