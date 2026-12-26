import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PriceModalMode } from '../types';

interface PriceModalProps {
  open: boolean;
  mode: PriceModalMode;
  onClose: () => void;
  onOpenFullHoreca?: () => void;
}

export function PriceModal({
  open,
  mode,
  onClose,
  onOpenFullHoreca,
}: PriceModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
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
  }, [open, mode]);

  if (!open) return null;

  const isCallback = mode === 'callback';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setPhone('');
    setCompany('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-ink/50 p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="price-modal-title"
        className="w-full max-w-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-xl"
      >
        <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
          <div>
            <h2
              id="price-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {isCallback ? 'Заказать звонок' : 'Прайс для кафе и опта'}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              {isCallback
                ? 'Перезвоним в течение 10 минут и ответим на вопросы по наличию и доставке.'
                : 'Отправим актуальный оптовый прайс в WhatsApp за 10 минут.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {submitted ? (
          <div className="flex flex-col gap-gutter-md py-gutter-md text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-fresh-green-soft text-fresh-green flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="font-headline text-title-lg text-light-on-surface">
              Заявка отправлена!
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {isCallback
                ? 'Менеджер скоро перезвонит вам по указанному номеру.'
                : 'Мы уже готовим ваш прайс-лист и скоро напишем в WhatsApp.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-md bg-cheese-amber text-on-cheese-amber font-label text-label-lg hover:bg-cheese-amber-tint transition-colors"
            >
              Готово
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Ваше имя
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Например, Азамат"
                className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Телефон или WhatsApp
              </span>
              <input
                type="tel"
                required
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+996 (___) __-__-__"
                className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
              />
            </label>

            {!isCallback && (
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Название заведения (для опта)
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Кафе, пекарня или магазин"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-fresh-green focus:ring-2 focus:ring-fresh-green/20 focus:outline-none"
                />
              </label>
            )}

            {!isCallback && onOpenFullHoreca && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullHoreca();
                }}
                className="self-start font-label text-label-sm text-fresh-green hover:underline"
              >
                Открыть расширенную анкету для HoReCa →
              </button>
            )}

            <footer className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-2.5 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-2.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-lg hover:bg-fresh-green-deep transition-colors"
              >
                Отправить
              </button>
            </footer>
          </form>
        )}
      </div>
    </div>
  );
}
