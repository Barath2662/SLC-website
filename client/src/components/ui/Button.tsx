import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-dark' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]/60 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98] cursor-pointer whitespace-nowrap';

    const variants = {
      primary:
        'gold-gradient-bg text-[#141E2B] shadow-md hover:brightness-105 hover:shadow-lg font-bold border border-[#B08227]/30',
      secondary:
        'bg-[#141E2B] text-white hover:bg-[#1F2F43] shadow-md font-semibold border border-[#141E2B]',
      outline:
        'bg-white border-2 border-[#C89B3C] text-[#8A6112] hover:bg-[#FAF6EC] hover:border-[#9E731B] shadow-sm font-semibold',
      'outline-dark':
        'bg-white/10 backdrop-blur-sm border-2 border-[#DFBE6F]/70 text-[#F3D991] hover:bg-[#DFBE6F] hover:text-[#141E2B] shadow-sm font-semibold',
      ghost:
        'bg-transparent text-[#334155] hover:text-[#8A6112] hover:bg-[#F3EFE6]',
    };

    const sizes = {
      sm: 'text-xs px-3.5 py-2 gap-1.5',
      md: 'text-sm px-5 py-2.5 gap-2',
      lg: 'text-sm sm:text-base px-6 sm:px-7 py-3 sm:py-3.5 gap-2',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current shrink-0" />
        ) : (
          leftIcon && <span className="shrink-0 flex items-center">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0 flex items-center">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
