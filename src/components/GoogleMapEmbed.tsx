import { ExternalLink, MapPin, SquareParking } from 'lucide-react';
import { STORE_INFO } from '../utils/format';

interface GoogleMapEmbedProps {
  query?: string;
}

export function GoogleMapEmbed({
  query = 'Ош, ул. Алайская, 35А, Кыргызстан',
}: GoogleMapEmbedProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  const embedUrl = apiKey
    ? (() => {
        const params = new URLSearchParams({
          key: apiKey,
          q: query,
          language: 'ru',
          region: 'KG',
          zoom: '16',
          solution_id: 'gmp_mcp_codeassist_v1_aistudio',
        });
        return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
      })()
    : null;

  return (
    <div className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm flex flex-col min-h-[420px]">
      <div className="relative flex-1 w-full min-h-[340px] bg-light-surface-container">
        {embedUrl ? (
          <iframe
            title={`Маркет «Сырный» на карте Google — ${STORE_INFO.addressShort}`}
            src={embedUrl}
            className="w-full h-full min-h-[340px] border-0 block"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center">
            <MapPin
              className="w-8 h-8 text-cheese-amber-deep"
              aria-hidden="true"
            />
            <p className="font-headline text-title-lg text-light-on-surface">
              Маркет «Сырный»
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm">
              Ключ Google Maps API не настроен. Вы можете открыть адрес напрямую в Google Картах.
            </p>
            <a
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-md hover:bg-fresh-green-deep transition-colors"
            >
              <span>Открыть в Google Картах</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1 text-body-sm text-light-on-surface-variant">
          <span className="font-label text-label-md text-light-on-surface">
            {STORE_INFO.addressShort}
          </span>
          <span className="inline-flex items-center gap-gutter-xs text-fresh-green-deep font-label text-label-sm">
            <SquareParking className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Парковка на 80 мест</span>
          </span>
        </div>
        <a
          href={googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-fresh-green hover:underline whitespace-nowrap shrink-0"
        >
          <span>Открыть в Google Картах</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
