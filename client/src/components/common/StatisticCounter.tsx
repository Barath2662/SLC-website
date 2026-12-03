import React from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export interface StatisticItemProps {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const StatisticCounter: React.FC<StatisticItemProps> = ({
  value,
  label,
  description,
  icon,
  className,
}) => {
  return (
    <Card className={cn('p-5 sm:p-6 text-center bg-white border-[#E5DFD3] hover:border-[#C89B3C]/45 shadow-sm flex flex-col items-center justify-center', className)}>
      {icon && (
        <div className="w-10 h-10 mx-auto mb-2.5 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/25 text-[#8A6112] flex items-center justify-center">
          {icon}
        </div>
      )}
      <div className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl gold-gradient-text mb-1">
        {value}
      </div>
      <div className="font-semibold text-[#141E2B] text-xs sm:text-sm tracking-wide mb-0.5">{label}</div>
      {description && <div className="text-[11px] sm:text-xs text-[#64748B] leading-snug">{description}</div>}
    </Card>
  );
};
