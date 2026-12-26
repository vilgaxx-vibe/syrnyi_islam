import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Headphones,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  HORECA_BUSINESS_TYPES,
  HORECA_CATEGORIES,
  HORECA_FREQUENCIES,
  IMAGES,
} from '../data/products';
import {
  buildHorecaWhatsAppMessage,
  buildWhatsAppUrl,
  STORE_INFO,
} from '../utils/format';
import { SafeImage } from './SafeImage';

interface HorecaPageProps {
  onGoToCatalog: () => void;
}

export function HorecaPage({ onGoToCatalog }: HorecaPageProps) {
  const [bizType, setBizType] = useState(HORECA_BUSINESS_TYPES[0].value);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    HORECA_CATEGORIES[0],
  ]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [frequency, setFrequency] = useState(HORECA_FREQUENCIES[1]);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setBizType(HORECA_BUSINESS_TYPES[0].value);
    setSelectedCategories([HORECA_CATEGORIES[0]]);
    setName('');
    setPhone('');
    setCompany('');
    setFrequency(HORECA_FREQUENCIES[1]);
    setNote('');
    setSubmitted(false);
  };

  const whatsappHref = buildWhatsAppUrl(
    buildHorecaWhatsAppMessage({
      bizType,
      company,
      name,
      phone,
      frequency,
      categories: selectedCategories,
      note,
    }),
  );

  return (
    <main className="flex-1 py-gutter-lg md:py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Left column: Wholesale advantages and price list preview */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="inline-flex items-center self-start gap-gutter-xs px-3 py-1 rounded-full bg-cheese-amber-soft text-on-cheese-amber font-label text-label-md">
                B2B и HoReCa отдел в г. Ош
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Запрос оптового прайс-листа для бизнеса
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Заполните короткую анкету — мы подберем персональные оптовые цены под ваше заведение и отправим актуальный прайс-лист в WhatsApp за 10 минут.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <SafeImage
                src={IMAGES.horecaKitchen}
                alt="Поставки продуктов для кафе и ресторанов в Оше"
                className="w-full h-52 object-cover"
              />
              <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Что вы получите в прайсе:
                </h2>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-start gap-gutter-xs">
                    <CheckCircle2
                      className="w-4 h-4 text-fresh-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-light-on-surface">
                      Оптовые цены от 1 упаковки и спеццены на объем
                    </span>
                  </div>
                  <div className="flex items-start gap-gutter-xs">
                    <CheckCircle2
                      className="w-4 h-4 text-fresh-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-light-on-surface">
                      Наличие сыров для пиццы, бургеров, роллов и выпечки
                    </span>
                  </div>
                  <div className="flex items-start gap-gutter-xs">
                    <CheckCircle2
                      className="w-4 h-4 text-fresh-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-light-on-surface">
                      Условия утреннего развоза по Ошу и оплаты по QR / безналу
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-md">
              <div className="w-11 h-11 rounded-md bg-fresh-green-soft text-fresh-green-deep flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-label text-label-md text-light-on-surface">
                  Срочный запрос?
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  Напишите напрямую менеджеру: {STORE_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Extended HoReCa request form */}
          <div className="lg:col-span-7">
            <div className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              {submitted ? (
                <div className="py-gutter-xl flex flex-col items-center text-center gap-gutter-md">
                  <div className="w-14 h-14 rounded-full bg-fresh-green-soft text-fresh-green flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Заявка на прайс принята!
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                    Менеджер оптового отдела «Сырный» уже формирует актуальный прайс-лист и отправит его вам в WhatsApp в течение 10 минут.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-gutter-lg py-2.5 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors"
                    >
                      Отправить еще одну
                    </button>
                    <button
                      type="button"
                      onClick={onGoToCatalog}
                      className="px-gutter-lg py-2.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg hover:bg-fresh-green-deep transition-colors"
                    >
                      Перейти в каталог
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-gutter-lg"
                >
                  {/* Step 1: Business format */}
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-lg text-light-on-surface">
                      1. Формат вашего бизнеса
                    </span>
                    <div
                      className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm"
                      role="radiogroup"
                      aria-label="Формат бизнеса"
                    >
                      {HORECA_BUSINESS_TYPES.map((type) => {
                        const selected = bizType === type.value;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setBizType(type.value)}
                            className={`px-3 py-2.5 rounded-md font-label text-label-md text-center transition-colors duration-state-change ${
                              selected
                                ? 'bg-fresh-green text-on-fresh-green'
                                : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                            }`}
                          >
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Categories of interest */}
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-lg text-light-on-surface">
                      2. Какие категории товаров интересуют?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      {HORECA_CATEGORIES.map((category) => (
                        <label
                          key={category}
                          className="flex items-center gap-gutter-sm p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant cursor-pointer hover:border-fresh-green transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() => toggleCategory(category)}
                            className="w-4 h-4 rounded text-fresh-green accent-fresh-green focus:ring-fresh-green"
                          />
                          <span className="font-body text-body-sm text-light-on-surface">
                            {category}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Contact details */}
                  <div className="flex flex-col gap-gutter-md">
                    <span className="font-label text-label-lg text-light-on-surface">
                      3. Контактные данные
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">
                          Ваше имя *
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Например, Бектур"
                          className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">
                          Телефон / WhatsApp *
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
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+996 (___) __-__-__"
                            className="w-full pl-10 pr-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                          />
                        </div>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">
                          Название заведения *
                        </span>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Кафе «Алай», Пиццерия..."
                          className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">
                          Частота закупок
                        </span>
                        <select
                          value={frequency}
                          onChange={(e) => setFrequency(e.target.value)}
                          className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                        >
                          {HORECA_FREQUENCIES.map((freq) => (
                            <option key={freq} value={freq}>
                              {freq}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Комментарий или нужные позиции
                      </span>
                      <textarea
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Например: интересует моцарелла для пиццы, масло фритюрное и куриное филе"
                        className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* Submit buttons */}
                  <div className="flex flex-col sm:flex-row gap-gutter-sm pt-2">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg shadow-sm hover:bg-cheese-amber-tint transition-colors duration-state-change whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Получить прайс-лист</span>
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg shadow-sm hover:bg-fresh-green-deep transition-colors duration-state-change whitespace-nowrap"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Отправить в WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
