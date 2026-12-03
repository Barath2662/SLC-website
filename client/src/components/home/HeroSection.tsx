import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, ShieldCheck, Clock, Award, ArrowRight } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';
import { useContactModal } from '@/context/ContactModalContext';

export const HeroSection: React.FC = () => {
  const { openCallModal, openWhatsAppModal } = useContactModal();

  return (
    <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:min-h-[calc(100vh-2rem)] flex items-center bg-gradient-to-b from-[#F3EFE6] via-[#FAF8F4] to-[#FAF8F4] border-b border-[#E5DFD3] overflow-hidden">
      {/* Subtle Warm Gold Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#C89B3C]/12 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#8A6112] px-3.5 py-1.5 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 inline-block">
              Coimbatore's Premier Cab & Travel Service Since {BRAND_DETAILS.establishedYear}
            </span>

            <h1 className="font-serif font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#141E2B] tracking-tight leading-[1.15]">
              Comfortable, Punctual & Trusted Journeys Across{' '}
              <span className="gold-gradient-text">South India</span>
            </h1>

            <p className="text-[#475569] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              From 24×7 airport pickups at CJB to memorable outstation tours to Ooty, Munnar & Kodaikanal—Srii Lakshmi Cab provides clean, sanitized cars, Tempo Travellers, Force Urbanias, and tourist buses driven by senior highway professionals.
            </p>

            {/* Direct Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={openCallModal}
                className="w-full sm:w-auto shadow-md"
                leftIcon={<Phone className="w-4 h-4 sm:w-5 sm:h-5" />}
              >
                Call Desk
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => openWhatsAppModal()}
                className="w-full sm:w-auto"
                leftIcon={<MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700" />}
              >
                WhatsApp Enquiry
              </Button>

              <Link to={ROUTES.REQUEST_QUOTE} className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                  rightIcon={<ArrowRight className="w-4 h-4 text-[#DFBE6F]" />}
                >
                  Plan My Journey
                </Button>
              </Link>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-5 border-t border-[#E5DFD3] flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#475569] font-medium">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#9E731B] shrink-0" />
                <span>24×7 Instant Dispatch</span>
              </div>

              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Verified Commercial Drivers</span>
              </div>

              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-[#9E731B] shrink-0" />
                <span>{BRAND_DETAILS.experienceYears} Years Trusted Heritage</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#C89B3C]/35 shadow-2xl gold-border-glow bg-[#141E2B] group">
              <img
                src="https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318476/urbania_y7dch0.webp"
                alt="Srii Lakshmi Cab Force Urbania & Luxury Fleet"
                className="w-full h-72 sm:h-88 lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/92 via-[#141E2B]/30 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 space-y-2 text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F3D991] px-2.5 py-1 rounded-full bg-[#141E2B]/80 border border-[#DFBE6F]/40 backdrop-blur-md inline-block">
                  {BRAND_DETAILS.experienceYears} Years Excellence
                </span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                  Force Urbania & Executive Fleet
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Sanitized interiors, European monocoque air suspension & experienced senior drivers for every outstation trip.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
