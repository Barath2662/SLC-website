import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, Compass, Users, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { TrustBar } from '@/components/home/TrustBar';
import { CTABanner } from '@/components/common/CTABanner';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BRAND_DETAILS } from '@/constants/brand';
import { PAGE_SEO_DATA } from '@/data/seo';
import { ROUTES } from '@/constants/routes';
import { useContactModal } from '@/context/ContactModalContext';

export const AboutPage: React.FC = () => {
  const { openCallModal } = useContactModal();

  const pillars = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#9E731B]" />,
      title: 'Safety First Always',
      description: 'Every vehicle is sanitized, RTO-compliant, insured, and regularly serviced for zero-breakdown reliability.',
    },
    {
      icon: <Users className="w-6 h-6 text-[#9E731B]" />,
      title: 'Senior Highway Chauffeurs',
      description: 'Courteous, uniformed drivers experienced in Nilgiri & Western Ghats hairpin bends and multi-state routes.',
    },
    {
      icon: <Compass className="w-6 h-6 text-[#9E731B]" />,
      title: 'Pan-South India Coverage',
      description: 'Seamless interstate permits for Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh trips from Coimbatore.',
    },
    {
      icon: <Award className="w-6 h-6 text-[#9E731B]" />,
      title: 'Personal Travel Concierge',
      description: 'Dedicated human advisors—no bots or hidden pricing—helping families, corporates, and wedding planners.',
    },
  ];

  return (
    <>
      <MetaHead
        title={PAGE_SEO_DATA.about.title}
        description={PAGE_SEO_DATA.about.description}
        keywords={PAGE_SEO_DATA.about.keywords}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About Us' }]} variant="dark" />

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block">
              Trusted Since {BRAND_DETAILS.establishedYear} · Coimbatore
            </span>
            <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              About {BRAND_DETAILS.name}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Founded in {BRAND_DETAILS.establishedYear}, {BRAND_DETAILS.name} has been delivering dependable, punctual, and comfortable travel experiences across Coimbatore and South India for over {BRAND_DETAILS.experienceYears} years.
            </p>
          </div>
        </div>
      </div>

      {/* Story & Image Split */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#C89B3C]/35 shadow-xl">
              <img
                src="https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318270/suv_nx367f.webp"
                alt="Srii Lakshmi Cab Fleet Heritage"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-serif font-bold text-lg">{BRAND_DETAILS.tagline}</p>
                <p className="text-xs text-slate-300 mt-0.5">{BRAND_DETAILS.address.area}, {BRAND_DETAILS.address.city}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6112] px-3 py-1 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 inline-block">
              Our Heritage & Story
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-[#141E2B] leading-tight">
              A Legacy Built on Punctuality, Clean Vehicles & Genuine Hospitality
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Headquartered in Singanallur, Coimbatore, {BRAND_DETAILS.name} began with a clear commitment: to make road travel across South India feel safe, unhurried, and genuinely welcoming for families, business travellers, and tour groups.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              Today, our fleet spans executive hatchbacks and sedans, Innova Crysta MPVs, 9/13/17-seater Tempo Travellers, luxury Force Urbania vans, 21-seater coaches, 35-seater mini buses, and 55-seater tourist buses—serving airport transfers at CJB, family hill holidays, temple circuits, weddings, and corporate mobility 24×7.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '24×7 Flight-Tracked Airport Transfers',
                'Experienced Hill & Ghat Drivers',
                'Sanitized AC Vehicles Every Trip',
                'GST Billing for Corporates',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs font-semibold text-[#141E2B]">
                  <CheckCircle2 className="w-4 h-4 text-[#9E731B] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link to={ROUTES.FLEET}>
                <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Our Fleet
                </Button>
              </Link>
              <Button variant="outline" size="md" onClick={openCallModal} leftIcon={<Phone className="w-4 h-4" />}>
                Speak With Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-[#F3EFE6] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card hoverEffect={false} className="p-7 sm:p-8 bg-white border-[#E5DFD3] space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8A6112]">Our Vision</span>
              <h3 className="font-serif font-bold text-2xl text-[#141E2B]">Most Trusted Travel Partner</h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                To remain the most trusted, customer-centric travel service provider in Coimbatore by delivering safe, comfortable, and memorable road journeys across South India.
              </p>
            </Card>

            <Card hoverEffect={false} className="p-7 sm:p-8 bg-white border-[#E5DFD3] space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8A6112]">Our Mission</span>
              <h3 className="font-serif font-bold text-2xl text-[#141E2B]">Excellence in Every Mile</h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                To provide dependable, professional, and transparent transportation with a spotless fleet, veteran highway drivers, and attentive 24×7 support.
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <Card key={idx} className="p-6 bg-white border-[#E5DFD3] space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/30 flex items-center justify-center">
                  {pillar.icon}
                </div>
                <h4 className="font-serif font-bold text-lg text-[#141E2B]">{pillar.title}</h4>
                <p className="text-xs text-[#475569] leading-relaxed">{pillar.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <TrustBar />

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <CTABanner />
      </div>
    </>
  );
};

export default AboutPage;
