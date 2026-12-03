import React from 'react';
import { Phone, MessageSquare, ShieldCheck, Clock, Award } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { Button } from '@/components/ui/Button';
import { useContactModal } from '@/context/ContactModalContext';

export const CTABanner: React.FC = () => {
  const { openCallModal, openWhatsAppModal } = useContactModal();

  return (
    <div className="relative rounded-3xl overflow-hidden dark-hero-bg border border-[#C89B3C]/35 p-6 sm:p-12 shadow-2xl">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#C89B3C]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3.5 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block">
          24×7 Instant Cab Dispatch
        </span>

        <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
          Ready to Book Your Journey With Srii Lakshmi Cab?
        </h2>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Whether you need an immediate airport drop, an outstation trip to Ooty, or corporate group travel—our travel desk is online 24×7 to assist you.
        </p>

        {/* Call & WhatsApp CTAs */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button
            variant="primary"
            size="lg"
            onClick={openCallModal}
            className="w-full sm:w-auto shadow-xl"
            leftIcon={<Phone className="w-5 h-5" />}
          >
            Call {BRAND_DETAILS.phones[0].display}
          </Button>

          <Button
            variant="outline-dark"
            size="lg"
            onClick={() => openWhatsAppModal()}
            className="w-full sm:w-auto"
            leftIcon={<MessageSquare className="w-5 h-5 text-emerald-400" />}
          >
            WhatsApp Instant Enquiry
          </Button>
        </div>

        {/* Feature Trust Bullets */}
        <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-300">
          <div className="flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-[#DFBE6F]" />
            <span>24×7 Round-The-Clock Support</span>
          </div>

          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Verified Commercial Drivers</span>
          </div>

          <div className="flex items-center space-x-1.5">
            <Award className="w-4 h-4 text-[#DFBE6F]" />
            <span>{BRAND_DETAILS.experienceYears} Years Trusted Heritage</span>
          </div>
        </div>
      </div>
    </div>
  );
};
