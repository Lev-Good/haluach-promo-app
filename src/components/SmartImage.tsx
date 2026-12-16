import { useState, type ImgHTMLAttributes } from 'react';
import { Award } from 'lucide-react';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackClassName = '',
  ...rest
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'תמונה'}
        className={`flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#0343aa] to-[#1d4ed8] text-amber-300 ${fallbackClassName || className}`}
      >
        <Award className="h-7 w-7 opacity-90" aria-hidden="true" />
        {fallbackLabel && (
          <span className="mt-1 px-2 text-center text-xs font-semibold text-white">
            {fallbackLabel}
          </span>
        )}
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
      {...rest}
    />
  );
}
