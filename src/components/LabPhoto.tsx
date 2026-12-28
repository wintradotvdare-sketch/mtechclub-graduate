import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface LabPhotoProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  cropBottomBanner?: boolean;
  priority?: boolean;
  /** Optional custom percentage height to smoothly crop baked-in bottom caption strips */
  imageHeightPercent?: number;
  fit?: 'cover' | 'contain';
  backdropClass?: string;
}

/**
 * Renders uploaded MTech Club Lagos lab photography cleanly.
 * By default trims the bottom numbered caption banner present on the supplied slides
 * while preserving faces, laptops, hardware, and MTech Club signage.
 */
export function LabPhoto({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  cropBottomBanner = true,
  priority = false,
  imageHeightPercent = 126,
  fit = 'cover',
  backdropClass = 'bg-[#081020]',
}: LabPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0D172B] via-[#081020] to-[#050A14] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Monitor className="w-8 h-8 text-[#65E828]/70 mb-2" aria-hidden="true" />
        <span className="text-xs text-slate-400 max-w-[240px] leading-relaxed">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${backdropClass} ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        style={
          cropBottomBanner
            ? {
                position: 'absolute',
                top: '-2%',
                left: '-2%',
                width: '104%',
                height: `${imageHeightPercent}%`,
                maxWidth: 'none',
                objectFit: 'cover',
                objectPosition: 'center top',
              }
            : undefined
        }
        className={
          cropBottomBanner
            ? 'transition-transform duration-500 ease-out'
            : `w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500 ease-out`
        }
      />
    </div>
  );
}
