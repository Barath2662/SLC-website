import React from 'react';
import { MetaHead } from '@/seo/MetaHead';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Card } from '@/components/ui/Card';
import { BRAND_DETAILS } from '@/constants/brand';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <MetaHead
        title="Privacy Policy"
        description="Privacy Policy for Srii Lakshmi Cab, Coimbatore. Learn how we protect your enquiry details."
      />

      <div className="pt-28 pb-14 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} variant="dark" />
          <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-300 text-sm mt-2">
            Your privacy and trust matter to {BRAND_DETAILS.name}.
          </p>
        </div>
      </div>

      <section className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card hoverEffect={false} className="p-6 sm:p-10 bg-white border-[#E5DFD3] space-y-6 text-sm text-[#475569] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">1. Information We Collect</h2>
            <p>
              When you submit a travel enquiry through our website, we collect only the details you voluntarily provide—such as your name, mobile phone number, pickup location, destination, travel date, passenger count, and vehicle preference.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">2. How We Use Your Information</h2>
            <p>
              Your contact and trip details are used strictly by the {BRAND_DETAILS.name} travel desk to respond to your enquiry, recommend a suitable vehicle, and coordinate your requested journey. We never sell, rent, or share customer phone numbers or trip details with third-party marketers.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">3. No Online Payments or Account Tracking</h2>
            <p>
              This website is a lead-generation and travel information portal. We do not collect credit/debit card numbers, bank details, or user passwords on this site.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-[#141E2B]">4. Contact Us</h2>
            <p>
              For any privacy questions or to request removal of an enquiry record, please email{' '}
              <a href={`mailto:${BRAND_DETAILS.email}`} className="text-[#8A6112] font-semibold hover:underline">
                {BRAND_DETAILS.email}
              </a>{' '}
              or call {BRAND_DETAILS.phones[0].display}.
            </p>
          </div>
        </Card>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
