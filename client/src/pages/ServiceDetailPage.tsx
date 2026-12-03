import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Phone, MessageSquare, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FleetCard } from '@/components/fleet/FleetCard';
import { DestinationCard } from '@/components/destination/DestinationCard';
import { ServiceCard } from '@/components/services/ServiceCard';
import { FAQAccordion } from '@/components/faq/FAQAccordion';
import { UniversalEnquiryForm } from '@/components/enquiry/UniversalEnquiryForm';
import { CTABanner } from '@/components/common/CTABanner';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

import { SERVICES_DATA } from '@/data/services';
import { FLEET_DATA } from '@/data/fleet';
import { DESTINATIONS_DATA } from '@/data/destinations';
import { ROUTES } from '@/constants/routes';
import { useContactModal } from '@/context/ContactModalContext';
import NotFoundPage from './NotFoundPage';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openCallModal, openWhatsAppModal } = useContactModal();

  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const recommendedVehicles = FLEET_DATA.filter((v) =>
    service.recommendedVehicles.some(
      (rv) => v.name.toLowerCase().includes(rv.toLowerCase()) || rv.toLowerCase().includes(v.name.toLowerCase())
    )
  );
  const displayVehicles = recommendedVehicles.length > 0 ? recommendedVehicles.slice(0, 3) : FLEET_DATA.slice(0, 3);

  const relatedDestinations = DESTINATIONS_DATA.slice(0, 3);
  const otherServices = SERVICES_DATA.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      <MetaHead
        title={`${service.title} in Coimbatore`}
        description={`${service.fullDescription.slice(0, 155)}...`}
        keywords={[
          `${service.title} Coimbatore`,
          'South India tour packages',
          'Tamil Nadu Kerala Karnataka Andhra tour',
          'Srii Lakshmi Cab',
        ]}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Services', path: ROUTES.SERVICES }, { label: service.title }]} variant="dark" />

          <div className="max-w-3xl mt-2 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block">
              Dedicated Travel Service
            </span>

            <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              {service.title}
            </h1>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {service.subtitle}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={openCallModal}
                leftIcon={<Phone className="w-4 h-4" />}
              >
                Call Desk
              </Button>

              <Button
                variant="outline-dark"
                size="md"
                onClick={() => openWhatsAppModal(`Hello Srii Lakshmi Cab, I am interested in enquiring about ${service.title}.`)}
                leftIcon={<MessageSquare className="w-4 h-4 text-emerald-400" />}
              >
                WhatsApp Enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Service Overview & Description */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#141E2B]">
              Why Choose Srii Lakshmi Cab for {service.title}
            </h2>

            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              {service.fullDescription}
            </p>

            {/* Key Benefits Matrix */}
            <div className="pt-4 space-y-3">
              <h3 className="font-serif font-bold text-lg text-[#141E2B]">Key Service Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.keyBenefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-4 rounded-xl bg-white border border-[#E5DFD3] shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#9E731B] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1E293B] font-medium leading-snug">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Service Trust Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <Card hoverEffect={false} className="p-6 bg-white border-[#E5DFD3] space-y-5 shadow-md">
              <h3 className="font-serif font-bold text-lg text-[#141E2B] border-b border-[#E5DFD3] pb-3">
                Service Commitment
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-[#334155]">
                <div className="flex items-center space-x-3 py-1">
                  <Clock className="w-4 h-4 text-[#9E731B] shrink-0" />
                  <span>24×7 Round-The-Clock Dispatch</span>
                </div>

                <div className="flex items-center space-x-3 py-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Verified Highway Commercial Drivers</span>
                </div>

                <div className="flex items-center space-x-3 py-1">
                  <Award className="w-4 h-4 text-[#9E731B] shrink-0" />
                  <span>Transparent Custom Itineraries</span>
                </div>
              </div>

              <div className="pt-2">
                <Link to={`${ROUTES.REQUEST_QUOTE}?service=${encodeURIComponent(service.title)}`} className="block">
                  <Button variant="primary" size="md" className="w-full text-xs" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Enquire for {service.title}
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 2: Recommended Vehicles */}
      <section className="py-16 bg-[#F3EFE6] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Recommended Fleet"
            title={`Best Vehicles for ${service.title}`}
            subtitle="Explore our clean, comfortable vehicle categories frequently chosen for this travel service."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayVehicles.map((v) => (
              <FleetCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: How It Works Process */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Effortless Booking"
          title="How It Works"
          subtitle="Simple 4-step process from enquiry to enjoying your journey."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '01', title: 'Share Trip Details', desc: 'Tell us your pickup, destination, travel dates & group size.' },
            { num: '02', title: 'Receive Travel Plan', desc: 'Our travel advisor provides customized vehicle recommendations.' },
            { num: '03', title: 'Driver Assigned', desc: 'Driver contact and vehicle details sent prior to departure time.' },
            { num: '04', title: 'Enjoy Your Journey', desc: 'Relax in AC comfort with our courteous driver taking care of the road.' },
          ].map((step) => (
            <div key={step.num} className="p-5 rounded-2xl bg-white border border-[#E5DFD3] shadow-xs space-y-2">
              <span className="font-serif font-extrabold text-2xl text-[#9E731B]">{step.num}</span>
              <h3 className="font-serif font-bold text-base text-[#141E2B]">{step.title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Recommended Destinations */}
      <section className="py-16 bg-[#F3EFE6] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Popular Routes"
            title={`Top Destinations for ${service.title}`}
            subtitle="Explore popular tourist and pilgrimage spots from Coimbatore."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Universal Lead Form */}
      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <UniversalEnquiryForm
          initialService={service.title}
          formTitle={`Enquire for ${service.title}`}
          formSubtitle={`Fill out your journey requirements. Our travel advisor will reach out with the best travel plan for your ${service.title.toLowerCase()}.`}
        />
      </section>

      {/* Section 6: FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-16 bg-[#F3EFE6] border-y border-[#E5DFD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Frequently Asked Questions"
              title={`Questions About ${service.title}`}
            />

            <FAQAccordion items={service.faqs} />
          </div>
        </section>
      )}

      {/* Section 7: Other Services */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Other Services"
          title="Explore Related Travel Services"
          subtitle="Check out our other dedicated travel and transport solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherServices.map((os) => (
            <ServiceCard key={os.id} service={os} />
          ))}
        </div>
      </section>

      {/* Final CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <CTABanner />
      </div>
    </>
  );
};

export default ServiceDetailPage;
