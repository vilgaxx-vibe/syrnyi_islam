import { MessageCircle, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { buildWhatsAppUrl, formatSom } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  cartQty: number;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  cartQty,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative bg-light-surface-container-low">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-44 object-cover"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-fresh-green text-on-fresh-green font-label text-label-sm">
            Цена опт / розница
          </span>
        </div>
        <div className="p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            {product.pack}
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface">
            {product.name}
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {product.description}
          </p>
          <div className="flex items-baseline gap-gutter-sm pt-2 tabular-nums">
            <span className="font-headline text-headline-md text-fresh-green">
              {formatSom(product.retailPrice)}
            </span>
            <span className="font-body text-body-sm text-cheese-amber-deep">
              опт: {formatSom(product.wholesalePrice)}
            </span>
          </div>
        </div>
      </div>

      <footer className="p-gutter-md pt-0 flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-fresh-green text-on-fresh-green font-label text-label-md hover:bg-fresh-green-deep active:scale-[0.98] transition-all duration-state-change whitespace-nowrap"
        >
          <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{cartQty > 0 ? `В корзине (${cartQty})` : 'В корзину'}</span>
        </button>
        <a
          href={buildWhatsAppUrl(product.whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Заказать ${product.name} в WhatsApp`}
          className="w-10 h-10 rounded-md bg-cheese-amber-soft text-on-cheese-amber hover:bg-cheese-amber-tint flex items-center justify-center shrink-0 transition-colors duration-state-change"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
