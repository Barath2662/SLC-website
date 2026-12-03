import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowRight, Award } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';

export const AboutPreview: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F3EFE6] border-y border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Column: Image Showcase */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#C89B3C]/35 shadow-xl gold-border-glow bg-[#141E2B]">
              <img
                src="https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318325/mvp_q9ivag.webp"
                alt="Srii Lakshmi Cab premium travel fleet in Coimbatore"
                className="w-full h-[320px] sm:h-[420px] lg:h-[460px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/75 via-transparent to-transparent" />

              {/* Overlaid Experience Floating Badge (contained inside card on mobile for zero overflow) */}
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 bg-white/95 border border-[#C89B3C]/40 backdrop-blur-xl p-4 sm:p-5 rounded-2xl shadow-xl flex items-center space-x-3.5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl gold-gradient-bg text-[#141E2B] font-serif font-extrabold text-lg sm:text-xl flex items-center justify-center shrink-0">
                  {BRAND_DETAILS.experienceYears}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#141E2B] text-sm sm:text-base">Years of Excellence</h4>
                  <p className="text-[11px] sm:text-xs text-[#475569]">
                    Serving Coimbatore & South India since {BRAND_DETAILS.establishedYear}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Value Proposition */}
          <div className="space-y-5">
            <div className="space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6112] px-3 py-1 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 inline-block">
                About {BRAND_DETAILS.name}
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-[#141E2B] tracking-tight leading-tight">
                Travel with Confidence & Executive Comfort
              </h2>
            </div>

            <p className="text-[#334155] text-sm sm:text-base leading-relaxed font-medium">
              Founded in {BRAND_DETAILS.establishedYear}, {BRAND_DETAILS.name} has been providing dependable travel solutions from Coimbatore for nearly two decades. We believe every journey deserves comfort, safety, and professional service.
            </p>

            <p className="text-[#475569] text-xs sm:text-sm leading-relaxed">
              From airport transfers and family vacations to corporate travel, wedding logistics, and multi-day South India tour packages, we offer a diverse fleet driven by seasoned, courteous highway professionals.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2.5 text-xs font-semibold text-[#141E2B]">
                <CheckCircle2 className="w-4 h-4 text-[#9E731B] shrink-0" />
                <span>Well-Maintained Clean Fleet</span>
              </div>

              <div className="flex items-center space-x-2.5 text-xs font-semibold text-[#141E2B]">
                <ShieldCheck className="w-4 h-4 text-[#9E731B] shrink-0" />
                <span>Hill Road Expert Drivers</span>
              </div>

              <div className="flex items-center space-x-2.5 text-xs font-semibold text-[#141E2B]">
                <Award className="w-4 h-4 text-[#9E731B] shrink-0" />
                <span>Transparent Custom Packages</span>
              </div>

              <div className="flex items-center space-x-2.5 text-xs font-semibold text-[#141E2B]">
                <CheckCircle2 className="w-4 h-4 text-[#9E731B] shrink-0" />
                <span>24×7 Direct Travel Desk</span>
              </div>
            </div>

            <div className="pt-3">
              <Link to={ROUTES.ABOUT}>
                <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
