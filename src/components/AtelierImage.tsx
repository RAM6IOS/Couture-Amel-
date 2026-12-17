import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface AtelierImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function AtelierImage({
  src,
  alt,
  className = 'w-full aspect-[4/3] object-cover',
  fallbackTitle,
}: AtelierImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-light-surface-container to-light-surface-variant flex flex-col items-center justify-center p-6 text-center gap-3`}
      >
        <div className="w-12 h-12 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-secondary">
          <Scissors className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackTitle ? (
          <span className="font-title text-sm font-bold text-light-on-surface-variant max-w-xs">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
