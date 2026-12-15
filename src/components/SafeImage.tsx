import {useState} from 'react';
import {Utensils} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Restaurante & Bar Chamariz',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#19191D] via-[#121215] to-[#0B0B0C] p-6 text-center border border-white/10 ${className}`}
      >
        <Utensils className="h-7 w-7 text-[#C9A96E]/70 mb-3" strokeWidth={1.5} />
        <span className="font-editorial text-lg text-[#F5F0E6] tracking-wide">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-xs text-[#8E867A]">Menongue · Cubango</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
