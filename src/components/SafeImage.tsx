import { useState, type ImgHTMLAttributes, type ReactNode } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
  fallback?: ReactNode;
}

export function SafeImage({
  className = '',
  fallbackClassName = '',
  fallback,
  alt = '',
  onError,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (fallback) return <>{fallback}</>;

    return (
      <div
        aria-hidden={alt === '' ? true : undefined}
        role={alt !== '' ? 'img' : undefined}
        aria-label={alt !== '' ? alt : undefined}
        className={`bg-gradient-to-br from-pastel-blush/70 via-light-surface-container-low to-gold-soft/50 ${fallbackClassName || className}`}
      />
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
}
