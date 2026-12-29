import { Store } from 'lucide-react'
import { useState } from 'react'

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  eager?: boolean
}

/** Если фото не загрузилось, показывает нейтральную заглушку вместо сломанной картинки. */
export function SafeImage({ src, alt, className = '', eager = false }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState('')
  const [loadedSrc, setLoadedSrc] = useState('')

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-subtle text-gray-400 ${className}`}
      >
        <Store className="size-8" aria-hidden />
      </div>
    )
  }
  return (
    <div className={`overflow-hidden bg-subtle ${className}`}>
      <img
        src={src}
        alt={alt}
        width={512}
        height={382}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoadedSrc(src)}
        onError={() => setFailedSrc(src)}
        className={`size-full object-cover transition-[opacity,scale] duration-700 ease-smooth group-hover:scale-[1.04] ${
          eager || loadedSrc === src ? '' : 'opacity-0'
        }`}
      />
    </div>
  )
}
