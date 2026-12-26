import { useState } from 'react';
import { Store } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-cheese-amber-soft via-light-surface-container-low to-fresh-green-soft text-on-cheese-amber/70 p-4 text-center ${className}`}
      >
        <Store className="w-8 h-8 text-cheese-amber-deep/70" aria-hidden="true" />
        <span className="font-label text-label-sm line-clamp-2 max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
