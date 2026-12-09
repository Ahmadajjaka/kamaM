import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  aspectHint?: 'portrait' | 'document';
  size?: 'hero' | 'showcase' | 'compact';
  className?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  src,
  alt,
  aspectHint = 'portrait',
  size = 'showcase',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  const widthClass =
    size === 'hero'
      ? 'w-[248px] sm:w-[266px] lg:w-[274px]'
      : size === 'compact'
        ? 'w-[240px] sm:w-[260px]'
        : 'w-[272px] sm:w-[300px]';

  const screenAspectClass =
    aspectHint === 'document' ? 'aspect-[3/4]' : 'aspect-[9/19.2]';

  return (
    <div
      className={`relative mx-auto select-none ${widthClass} ${className}`}
    >
      <div className="rounded-[2.4rem] bg-[#141B24] p-2.5 shadow-[0_24px_60px_-18px_rgba(13,15,20,0.45)] ring-1 ring-white/12 dark:ring-white/15">
        <div className="mx-auto mb-2 flex h-3.5 w-20 items-center justify-center rounded-full bg-[#090C11]">
          <span className="h-1.5 w-8 rounded-full bg-slate-700/70" />
        </div>
        <div
          className={`relative overflow-hidden rounded-[1.85rem] bg-[#0B1120] ring-1 ring-black/20 ${screenAspectClass}`}
        >
          {!hasError ? (
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              loading="eager"
              onError={() => setHasError(true)}
              className={`h-full w-full ${
                aspectHint === 'document'
                  ? 'bg-white object-contain p-1.5'
                  : 'object-cover object-top'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#1A334D] to-[#0B1120] p-6 text-center text-slate-200">
              <Smartphone className="h-10 w-10 text-[#82C341]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-slate-300">{alt}</p>
            </div>
          )}
        </div>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-slate-600/60" />
      </div>
    </div>
  );
};
