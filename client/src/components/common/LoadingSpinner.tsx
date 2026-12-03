import React from 'react';
import { BRAND_DETAILS } from '@/constants/brand';

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  fullScreen = true,
  message = 'Planning your journey...',
}) => {
  if (!fullScreen) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="w-10 h-10 border-3 border-[#C89B3C]/30 border-t-[#C89B3C] rounded-full animate-spin"></div>
        <p className="text-sm font-medium text-[#475569]">{message}</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F4] text-[#141E2B] px-4">
      {/* Brand Emblem */}
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-white border border-[#C89B3C]/45 flex items-center justify-center gold-border-glow animate-pulse overflow-hidden p-1.5">
          <img
            src={BRAND_DETAILS.logos.light}
            alt={BRAND_DETAILS.name}
            className="w-full h-full object-contain rounded-xl"
          />
        </div>
      </div>

      {/* Brand Title */}
      <h2 className="font-serif font-semibold text-xl text-[#141E2B] mb-1">
        {BRAND_DETAILS.name}
      </h2>
      <p className="text-xs text-[#8A6112] uppercase tracking-widest mb-8 font-semibold">
        Premium Travel Partner Since {BRAND_DETAILS.establishedYear}
      </p>

      {/* Progress Bar Loader */}
      <div className="w-48 h-1.5 bg-[#E5DFD3] rounded-full overflow-hidden mb-4">
        <div className="h-full gold-gradient-bg animate-[pulse_1.5s_infinite]"></div>
      </div>

      <p className="text-xs text-[#475569] tracking-wide font-medium">{message}</p>
    </div>
  );
};
