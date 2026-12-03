import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

export interface PillNavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface PillNavProps {
  logo?: React.ReactNode;
  logoAlt?: string;
  items: PillNavItem[];
  activeHref?: string;
  itemStyle?: 'pill' | 'underline' | 'none';
  hoverEffect?: 'fill' | 'glow' | 'scale';
  indicator?: 'dot' | 'bar' | 'none';
  layout?: 'split' | 'left' | 'center' | 'right';
  surface?: 'glass' | 'solid' | 'blur';
  size?: 'sm' | 'md' | 'lg';
  bounce?: number;
  stretch?: number;
  collapse?: 'auto' | 'never' | 'always';
  intro?: boolean;
  rightSlot?: React.ReactNode;
  className?: string;
}

const PillNav: React.FC<PillNavProps> = ({
  logo,
  logoAlt,
  items,
  activeHref,
  itemStyle = 'pill',
  hoverEffect = 'fill',
  indicator = 'dot',
  layout = 'split',
  surface = 'glass',
  size = 'md',
  bounce = 0.25,
  stretch = 0.35,
  collapse = 'auto',
  intro = false,
  rightSlot,
  className = '',
}) => {
  const location = useLocation();
  const currentPath = activeHref ?? location.pathname;
  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath === href || currentPath.startsWith(`${href}/`);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const sizeMap = {
    sm: { px: 'px-2.5 py-1', text: 'text-[11px] xl:text-xs', gap: 'gap-0.5 xl:gap-1.5' },
    md: { px: 'px-2.5 xl:px-3.5 py-1.5', text: 'text-xs xl:text-[13px]', gap: 'gap-0.5 xl:gap-1.5' },
    lg: { px: 'px-4 py-2', text: 'text-sm', gap: 'gap-2' },
  };
  const sz = sizeMap[size];

  const surfaceStyle: React.CSSProperties =
    surface === 'glass'
      ? {
          background: scrolled ? 'rgba(255,255,255,0.96)' : 'rgba(250,248,244,0.9)',
          backdropFilter: 'blur(18px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
          borderBottom: '1px solid rgba(200,155,60,0.22)',
          boxShadow: scrolled ? '0 4px 24px rgba(20,30,43,0.08)' : '0 1px 8px rgba(20,30,43,0.04)',
        }
      : surface === 'blur'
      ? {
          background: 'rgba(250,248,244,0.82)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: '1px solid #e5dfd3',
        }
      : {
          background: '#ffffff',
          borderBottom: '1px solid #e5dfd3',
        };

  const renderItem = (item: PillNavItem, idx: number, isMobile = false) => {
    const active_ = isActive(item.href);
    const hovered = hoveredIdx === idx;
    const baseClass = [
      'relative flex items-center font-semibold tracking-wide uppercase transition-all select-none whitespace-nowrap',
      isMobile ? 'w-full rounded-xl py-3 px-4 text-xs' : `${sz.text} ${sz.px} rounded-full`,
    ].join(' ');

    const bgColor = active_
      ? 'linear-gradient(135deg, #e5c675 0%, #c89b3c 52%, #b08227 100%)'
      : hovered && hoverEffect === 'fill'
      ? 'rgba(200,155,60,0.14)'
      : 'transparent';

    const textColor = active_ ? '#141e2b' : hovered ? '#141e2b' : '#334155';

    const springStyle: React.CSSProperties =
      !isMobile && hovered && !active_
        ? {
            transform: `scale(${1 + stretch * 0.05})`,
            transition: `transform ${bounce * 300}ms cubic-bezier(0.34,1.56,0.64,1)`,
          }
        : {
            transform: 'scale(1)',
            transition: `transform ${bounce * 200}ms ease`,
          };

    return (
      <Link
        key={item.href}
        to={item.href}
        onMouseEnter={() => setHoveredIdx(idx)}
        onMouseLeave={() => setHoveredIdx(null)}
        className={baseClass}
        style={{
          background: itemStyle === 'pill' ? bgColor : 'transparent',
          color: textColor,
          fontWeight: active_ ? 700 : 600,
          boxShadow: active_ && itemStyle === 'pill' ? '0 2px 10px rgba(176,130,39,0.28)' : undefined,
          textDecoration: 'none',
          ...springStyle,
        }}
        aria-current={active_ ? 'page' : undefined}
      >
        {item.icon && <span className="mr-1.5 opacity-80">{item.icon}</span>}
        {item.label}

        {indicator === 'dot' && active_ && !isMobile && (
          <span
            style={{
              position: 'absolute',
              bottom: itemStyle === 'pill' ? -6 : -4,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: '#b08227',
            }}
          />
        )}

        {indicator === 'bar' && active_ && itemStyle !== 'pill' && (
          <span
            style={{
              position: 'absolute',
              bottom: 0,
              left: '10%',
              right: '10%',
              height: 2,
              borderRadius: 1,
              background: 'linear-gradient(90deg, #b08227, #e5c675)',
            }}
          />
        )}
      </Link>
    );
  };

  const showMobileToggle = collapse === 'always' || collapse === 'auto';
  const headerHeight = size === 'sm' ? 56 : size === 'lg' ? 72 : 64;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${className}`}
        style={{
          ...surfaceStyle,
          opacity: intro ? (mounted ? 1 : 0) : 1,
          transition: 'opacity 0.45s ease, background 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 ${
            layout === 'split'
              ? 'justify-between'
              : layout === 'center'
              ? 'justify-center'
              : 'justify-start'
          }`}
          style={{ height: headerHeight }}
        >
          {/* Logo */}
          {logo && (
            <div className="flex items-center shrink-0">
              {typeof logo === 'string' ? (
                <img src={logo} alt={logoAlt || 'Logo'} className="h-8 w-auto" />
              ) : (
                logo
              )}
            </div>
          )}

          {/* Desktop Nav */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className={`hidden lg:flex items-center ${sz.gap}`}
            style={{
              flex: layout === 'split' ? 'none' : 1,
              justifyContent: layout === 'split' ? undefined : 'center',
            }}
          >
            {items.map((item, idx) => renderItem(item, idx))}
          </nav>

          {/* Right slot */}
          {rightSlot && (
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {rightSlot}
            </div>
          )}

          {/* Mobile hamburger */}
          {showMobileToggle && (
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-xl border border-[#E5DFD3] bg-white/90 text-[#141E2B] hover:border-[#C89B3C] transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span style={{ display: 'block', position: 'relative', width: 20, height: 14 }}>
                {[0, 6, 12].map((y, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'block',
                      position: 'absolute',
                      left: 0,
                      top: y,
                      width: mobileOpen && i === 1 ? 0 : 20,
                      height: 2,
                      borderRadius: 1,
                      background: '#141E2B',
                      transformOrigin: 'center',
                      transform: mobileOpen
                        ? i === 0
                          ? 'translateY(6px) rotate(45deg)'
                          : i === 1
                          ? 'scaleX(0)'
                          : 'translateY(-6px) rotate(-45deg)'
                        : 'none',
                      transition: 'transform 0.25s ease, width 0.25s ease',
                    }}
                  />
                ))}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className="lg:hidden fixed inset-0 z-30"
        style={{
          pointerEvents: mobileOpen ? 'auto' : 'none',
          opacity: mobileOpen ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#141E2B]/50 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className="absolute top-0 left-0 right-0 max-h-screen overflow-y-auto border-b border-[#E5DFD3]"
          style={{
            background: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(20px)',
            paddingTop: headerHeight,
            transform: mobileOpen ? 'translateY(0)' : 'translateY(-12px)',
            transition: 'transform 0.25s cubic-bezier(0.23,1,0.32,1)',
            boxShadow: '0 12px 36px rgba(20,30,43,0.14)',
          }}
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col p-4 gap-1.5 max-w-md mx-auto">
            {items.map((item, idx) => renderItem(item, idx, true))}
            {rightSlot && (
              <div className="mt-3 pt-3 border-t border-[#E5DFD3] grid grid-cols-2 gap-2">
                {rightSlot}
              </div>
            )}
          </nav>
        </div>
      </div>
    </>
  );
};

export default PillNav;
