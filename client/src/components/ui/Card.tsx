import React from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'dark' | 'glass' | 'cream' | 'navy';
  hoverEffect?: boolean;
  goldGlow?: boolean;
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'dark',
      hoverEffect = true,
      goldGlow = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'rounded-2xl transition-all duration-300 overflow-hidden';

    const variants = {
      dark: 'bg-white border border-[#E5DFD3] text-[#141E2B] shadow-sm',
      glass: 'bg-white/92 backdrop-blur-md border border-[#E5DFD3] text-[#141E2B] shadow-md',
      cream: 'bg-[#F3EFE6] border border-[#E5DFD3] text-[#141E2B] shadow-sm',
      navy: 'bg-[#141E2B] border border-[#283C54] text-white shadow-lg',
    };

    const hoverStyles = hoverEffect
      ? 'hover:-translate-y-1 hover:border-[#C89B3C]/50 hover:shadow-xl'
      : '';

    const glowStyles = goldGlow ? 'gold-border-glow border-[#C89B3C]/40' : '';

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], hoverStyles, glowStyles, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
