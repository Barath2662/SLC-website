import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '@/types';
import { cn } from '@/utils/cn';

export interface FAQAccordionProps {
  items: FAQItem[];
  allowMultiple?: boolean;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, allowMultiple = false }) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]);

  const toggleIndex = (index: number) => {
    if (allowMultiple) {
      if (openIndexes.includes(index)) {
        setOpenIndexes(openIndexes.filter((i) => i !== index));
      } else {
        setOpenIndexes([...openIndexes, index]);
      }
    } else {
      if (openIndexes.includes(index)) {
        setOpenIndexes([]);
      } else {
        setOpenIndexes([index]);
      }
    }
  };

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndexes.includes(idx);
        return (
          <div
            key={idx}
            className={cn(
              'rounded-2xl transition-all duration-300 border overflow-hidden',
              isOpen
                ? 'bg-white border-[#C89B3C]/60 shadow-md'
                : 'bg-white border-[#E5DFD3] hover:border-[#C89B3C]/40 shadow-xs'
            )}
          >
            <button
              type="button"
              onClick={() => toggleIndex(idx)}
              className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              aria-expanded={isOpen}
            >
              <div className="flex items-start sm:items-center space-x-3 min-w-0">
                <HelpCircle
                  className={cn(
                    'w-5 h-5 shrink-0 mt-0.5 sm:mt-0 transition-colors',
                    isOpen ? 'text-[#9E731B]' : 'text-[#94A3B8]'
                  )}
                />
                <span
                  className={cn(
                    'font-serif font-semibold text-base sm:text-lg transition-colors leading-snug',
                    isOpen ? 'text-[#8A6112]' : 'text-[#141E2B]'
                  )}
                >
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-300',
                  isOpen && 'rotate-180 text-[#9E731B]'
                )}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-3 text-sm text-[#475569] leading-relaxed border-t border-[#E5DFD3] sm:pl-12 animate-in fade-in duration-200">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
