import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TestimonialItem } from '@/types';
import ReflectiveCard from '@/components/ui/ReflectiveCard';

export interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <ReflectiveCard
      tint="#c89b3c"
      metalness={0.4}
      roughness={0.4}
      blurStrength={8}
      shine={0.55}
      glare={0.25}
      grayscale={0}
      warp={0.1}
      warpScale={1}
      bevel={1.5}
      tiltStrength={6}
      radius={20}
      enableTilt
      intro
      className="h-full"
    >
      <div
        className="p-6 sm:p-7 flex flex-col justify-between h-full relative"
        style={{
          background: 'linear-gradient(135deg, #FAF8F4 0%, #FFFFFF 100%)',
          border: '1px solid #E5DFD3',
          borderRadius: 20,
          minHeight: 250,
        }}
      >
        <Quote className="w-9 h-9 text-[#C89B3C]/18 absolute top-4 right-4 pointer-events-none" />

        <div className="space-y-4">
          {/* Stars */}
          <div className="flex items-center space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < testimonial.rating ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-[#CBD5E1]'
                }`}
              />
            ))}
          </div>

          {/* Review text */}
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed italic">
            "{testimonial.comment || testimonial.review}"
          </p>
        </div>

        {/* Customer info */}
        <div className="pt-5 mt-4 border-t border-[#E5DFD3] flex items-center justify-between gap-2">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-9 h-9 rounded-full gold-gradient-bg text-[#141E2B] font-serif font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
              {testimonial.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <h4 className="font-serif font-semibold text-[#141E2B] text-sm truncate">{testimonial.name}</h4>
              <span className="text-[11px] text-[#64748B] block truncate">{testimonial.location}</span>
            </div>
          </div>

          <span className="text-[11px] font-semibold text-[#8A6112] px-2.5 py-1 rounded-md bg-[#C89B3C]/12 border border-[#C89B3C]/30 shrink-0">
            {testimonial.tripType}
          </span>
        </div>
      </div>
    </ReflectiveCard>
  );
};
