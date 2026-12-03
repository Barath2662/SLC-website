import React from 'react';
import { MetaHead } from '@/seo/MetaHead';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Card } from '@/components/ui/Card';
import { BRAND_DETAILS } from '@/constants/brand';

export const TermsPage: React.FC = () => {
  return (
    <>
      <MetaHead
        title="Terms & Conditions"
        description="Terms and conditions for cab rentals, outstation tours, and group transport with Srii Lakshmi Cab, Coimbatore."
      />

      <div className="pt-28 pb-14 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Terms & Conditions' }]} variant="dark" />
          <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-slate-300 text-sm mt-2">
            Clear guidelines for travel arrangements with {BRAND_DETAILS.name}.
          </p>
        </div>
      </div>

      <section className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card hoverEffect={false} className="p-6 sm:p-10 bg-white border-[#E5DFD3] space-y-6 text-sm text-[#475569] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">1. Enquiry & Booking Confirmation</h2>
            <p>
              Submitting an enquiry form on this website does not constitute an automatic booking. All travel arrangements, vehicle assignments, and schedules are finalized only after direct confirmation with our travel advisor via phone or WhatsApp.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">2. Trip Inclusions & Permits</h2>
            <p>
              All applicable driver allowances, highway tolls, parking fees, hill entry charges, and interstate permits (Tamil Nadu, Kerala, Karnataka, Andhra Pradesh) are communicated transparently by our travel desk before trip confirmation.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">3. Schedule Changes & Cancellations</h2>
            <p>
              Please notify our 24×7 desk at {BRAND_DETAILS.phones[0].display} as early as possible for flight delays, pickup time adjustments, or trip rescheduling so we can coordinate your assigned chauffeur smoothly.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">4. Safety & Conduct</h2>
            <p>
              Our drivers follow statutory speed limits and ghat road safety guidelines at all times. Passengers are requested to adhere to seating capacity limits and state transport regulations for everyone’s safety.
            </p>
          </div>
        </Card>
      </section>
    </>
  );
};

export default TermsPage;
