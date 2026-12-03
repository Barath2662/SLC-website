import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { UniversalEnquiryForm } from '@/components/enquiry/UniversalEnquiryForm';
import { CTABanner } from '@/components/common/CTABanner';
import { ShieldCheck, Clock, Award, Phone } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { PAGE_SEO_DATA } from '@/data/seo';
import { useContactModal } from '@/context/ContactModalContext';

export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { openCallModal } = useContactModal();

  const vehicle = searchParams.get('vehicle') || undefined;
  const destination = searchParams.get('destination') || undefined;
  const service = searchParams.get('service') || undefined;

  return (
    <>
      <MetaHead
        title={PAGE_SEO_DATA.requestQuote.title}
        description={PAGE_SEO_DATA.requestQuote.description}
        keywords={PAGE_SEO_DATA.requestQuote.keywords}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Request a Quote' }]} variant="dark" />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block mb-3">
              Lead Generation & Travel Concierge
            </span>
            <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
              Tell Us About Your Journey
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Complete the form below with your journey details. Our travel advisor will personally contact you with the most suitable vehicle choice and custom travel plan.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <UniversalEnquiryForm
              initialVehicle={vehicle}
              initialDestination={destination}
              initialService={service}
              formTitle="Journey Consultation Request"
              formSubtitle="We never share your details or collect advance payments online to enquire."
            />
          </div>

          {/* Right Sidebar Trust Banner */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-3xl bg-white border border-[#C89B3C]/35 space-y-4 shadow-lg gold-border-glow">
              <h3 className="font-serif font-bold text-xl text-[#141E2B] border-b border-[#E5DFD3] pb-3">
                Why Enquire With Us?
              </h3>

              <div className="space-y-4 text-xs text-[#475569]">
                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-[#9E731B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#141E2B] block mb-0.5">Fast Advisor Contact</span>
                    <span>Response within 15–30 mins during business hours.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#141E2B] block mb-0.5">Zero Obligation</span>
                    <span>No advance payment required to receive guidance.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Award className="w-4 h-4 text-[#9E731B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#141E2B] block mb-0.5">{BRAND_DETAILS.experienceYears} Years Trusted Brand</span>
                    <span>Punctual drivers & sanitized clean vehicles.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#E5DFD3] text-center space-y-2.5 shadow-sm">
              <h4 className="font-serif font-bold text-base text-[#141E2B]">Prefer Calling Directly?</h4>
              <p className="text-xs text-[#475569]">Speak with our travel desk right away:</p>
              <button
                type="button"
                onClick={openCallModal}
                className="inline-flex items-center justify-center space-x-2 font-serif font-bold text-lg text-[#8A6112] hover:underline cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND_DETAILS.phones[0].display}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <CTABanner />
      </div>
    </>
  );
};

export default RequestQuotePage;
