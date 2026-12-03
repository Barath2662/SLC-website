import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: 'dark' | 'light';
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, variant = 'dark' }) => {
  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="Breadcrumb"
      className={
        isDark
          ? 'py-2.5 px-4 bg-white/8 backdrop-blur-md rounded-xl border border-white/15 mb-6 inline-block max-w-full'
          : 'py-2.5 px-4 bg-white rounded-xl border border-[#E5DFD3] mb-6 inline-block max-w-full shadow-xs'
      }
    >
      <ol
        className={`flex items-center space-x-2 text-xs overflow-x-auto whitespace-nowrap ${
          isDark ? 'text-slate-300' : 'text-[#475569]'
        }`}
      >
        <li>
          <Link
            to={ROUTES.HOME}
            className={`flex items-center transition-colors ${
              isDark ? 'hover:text-[#F3D991]' : 'hover:text-[#8A6112]'
            }`}
            title="Home"
          >
            <Home className="w-3.5 h-3.5 mr-1 shrink-0" />
            <span>Home</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center space-x-2">
              <ChevronRight
                className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-slate-500' : 'text-[#94A3B8]'}`}
              />
              {isLast || !item.path ? (
                <span
                  className={`font-semibold ${isDark ? 'text-[#F3D991]' : 'text-[#8A6112]'}`}
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`transition-colors ${
                    isDark ? 'hover:text-[#F3D991]' : 'hover:text-[#8A6112]'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
