import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, Instagram, ExternalLink } from 'lucide-react';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { OfficeMap } from '@/components/common/OfficeMap';
import { UniversalEnquiryForm } from '@/components/enquiry/UniversalEnquiryForm';
import { CTABanner } from '@/components/common/CTABanner';
import { Card } from '@/components/ui/Card';
import { BRAND_DETAILS } from '@/constants/brand';
import { PAGE_SEO_DATA } from '@/data/seo';
import { useContactModal } from '@/context/ContactModalContext';

export const ContactPage: React.FC = () => {
  const { openWhatsAppModal } = useContactModal();

  return (
    <>
      <MetaHead
        title={PAGE_SEO_DATA.contact.title}
        description={PAGE_SEO_DATA.contact.description}
        keywords={PAGE_SEO_DATA.contact.keywords}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact Us' }]} variant="dark" />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block mb-3">
              Let's Plan Your Next Journey
            </span>
            <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
              Contact Srii Lakshmi Cab
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Whether you are planning an airport transfer, family vacation to Ooty, corporate travel, or group tour—our team is here 24×7 to assist you.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Cards Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {/* Phone Card */}
          <Card className="p-6 bg-white border-[#E5DFD3] space-y-3 hover:border-[#C89B3C]/60">
            <div className="w-12 h-12 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/30 flex items-center justify-center text-[#8A6112]">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#141E2B]">Phone Numbers</h3>
            <div className="space-y-1.5 text-xs text-[#475569]">
              {BRAND_DETAILS.phones.map((p, idx) => (
                <div key={idx} className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={`tel:+91${p.raw}`}
                    className="hover:text-[#8A6112] font-semibold text-[#141E2B] transition-colors text-left"
                  >
                    {p.display}
                  </a>
                  {p.primary && <span className="text-[#8A6112] text-[10px] font-bold">(Primary)</span>}
                </div>
              ))}
            </div>
          </Card>

          {/* WhatsApp Card */}
          <Card className="p-6 bg-white border-[#E5DFD3] space-y-3 hover:border-emerald-400">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#141E2B]">WhatsApp Chat</h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Instant travel plan assistance & enquiry chat.
            </p>
            <button
              type="button"
              onClick={() => openWhatsAppModal()}
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 pt-1 cursor-pointer"
            >
              <span>Choose WhatsApp Number</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </Card>

          {/* Office Address Card */}
          <Card className="p-6 bg-white border-[#E5DFD3] space-y-3 hover:border-[#C89B3C]/60">
            <div className="w-12 h-12 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/30 flex items-center justify-center text-[#8A6112]">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#141E2B]">Office Address</h3>
            <p className="text-xs text-[#475569] leading-relaxed">{BRAND_DETAILS.address.full}</p>
          </Card>

          {/* Business Hours & Email Card */}
          <Card className="p-6 bg-white border-[#E5DFD3] space-y-3 hover:border-[#C89B3C]/60">
            <div className="w-12 h-12 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/30 flex items-center justify-center text-[#8A6112]">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#141E2B]">Business Hours</h3>
            <p className="text-xs font-bold text-[#8A6112]">{BRAND_DETAILS.businessHours}</p>
            <div className="pt-2 border-t border-[#E5DFD3] text-xs break-all">
              <span className="text-[#64748B]">Email: </span>
              <a href={`mailto:${BRAND_DETAILS.email}`} className="text-[#141E2B] hover:text-[#8A6112] font-medium">
                {BRAND_DETAILS.email}
              </a>
            </div>
          </Card>
        </div>

        {/* Map & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <OfficeMap />

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DFD3] shadow-sm flex items-center space-x-4">
              <div className="w-11 h-11 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center shrink-0">
                <Instagram className="w-6 h-6 text-pink-600" />
              </div>
              <div className="min-w-0">
                <h4 className="font-serif font-bold text-[#141E2B] text-sm">
                  Follow Srii Lakshmi Cab on Instagram
                </h4>
                <p className="text-xs text-[#475569] mb-1.5">
                  Check out latest fleet updates and customer trip stories.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={BRAND_DETAILS.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#8A6112] hover:underline inline-flex items-center space-x-1"
                  >
                    <span>@sriilakshmicab</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={BRAND_DETAILS.socials.googleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#141E2B] hover:text-[#8A6112] hover:underline inline-flex items-center space-x-1"
                  >
                    <span>Google Business Profile & Reviews</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <UniversalEnquiryForm
              formTitle="Send Us a Travel Message"
              formSubtitle="Share your travel details. Our team will contact you with the best vehicle choice and travel plan details."
            />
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

export default ContactPage;
