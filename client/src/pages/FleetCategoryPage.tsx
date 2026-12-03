import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Users, Luggage, CheckCircle2, Phone, MessageSquare, ArrowRight, ShieldCheck, Car } from 'lucide-react';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FleetCard } from '@/components/fleet/FleetCard';
import { DestinationCard } from '@/components/destination/DestinationCard';
import { FAQAccordion } from '@/components/faq/FAQAccordion';
import { UniversalEnquiryForm } from '@/components/enquiry/UniversalEnquiryForm';
import { CTABanner } from '@/components/common/CTABanner';
import { IdealTravelExperiences } from '@/components/fleet/IdealTravelExperiences';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

import { FLEET_DATA } from '@/data/fleet';
import { DESTINATIONS_DATA } from '@/data/destinations';
import { ROUTES } from '@/constants/routes';
import { useContactModal } from '@/context/ContactModalContext';
import NotFoundPage from './NotFoundPage';

export const FleetCategoryPage: React.FC = () => {
  const params = useParams<{ category?: string; slug?: string }>();
  const vehicleSlug = params.category || params.slug;
  const { openCallModal, openWhatsAppModal } = useContactModal();

  const vehicle = FLEET_DATA.find((v) => v.slug === vehicleSlug);

  if (!vehicle) {
    return <NotFoundPage />;
  }

  const relatedDestinations = DESTINATIONS_DATA.filter((d) =>
    d.recommendedVehicles.some(
      (rv) => rv.toLowerCase() === vehicle.name.toLowerCase() || vehicle.name.toLowerCase().includes(rv.toLowerCase())
    )
  ).slice(0, 3);
  const displayDestinations = relatedDestinations.length > 0 ? relatedDestinations : DESTINATIONS_DATA.slice(0, 3);

  const relatedVehicles = FLEET_DATA.filter((v) => v.id !== vehicle.id).slice(0, 3);

  return (
    <>
      <MetaHead
        title={`${vehicle.name} Taxi & Rental Service in Coimbatore`}
        description={`Rent ${vehicle.name} in Coimbatore for outstation trips, airport drops, and family tours. ${vehicle.passengerCapacity} Seater AC. ${vehicle.tagline}.`}
        keywords={[
          `${vehicle.name} rental Coimbatore`,
          `${vehicle.name} cab Coimbatore`,
          `${vehicle.name} outstation Tamil Nadu Kerala Karnataka`,
          'Srii Lakshmi Cab',
        ]}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Fleet', path: ROUTES.FLEET }, { label: vehicle.name }]} variant="dark" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-2">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block">
                Premium Fleet Category
              </span>

              <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                {vehicle.name} Rental in Coimbatore
              </h1>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {vehicle.tagline}
              </p>

              {/* Specs Pills */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-200 pt-2">
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <Users className="w-4 h-4 text-[#DFBE6F]" />
                  <span>{vehicle.passengerCapacity} Passenger Capacity</span>
                </div>

                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <Luggage className="w-4 h-4 text-[#DFBE6F]" />
                  <span>{vehicle.luggageCapacity}</span>
                </div>

                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>All-India & South India Permit</span>
                </div>
              </div>

              {/* CTAs triggering Contact Modal */}
              <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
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
                  onClick={() => openWhatsAppModal(`Hello Srii Lakshmi Cab, I want to enquire about renting a ${vehicle.name}.`)}
                  leftIcon={<MessageSquare className="w-4 h-4 text-emerald-400" />}
                >
                  WhatsApp Enquiry
                </Button>
              </div>
            </div>

            {/* Vehicle Hero Image */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#DFBE6F]/35 shadow-2xl bg-[#141E2B]">
                <img
                  src={vehicle.imageUrl}
                  alt={`Srii Lakshmi Cab ${vehicle.name}`}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Overview & Specs */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#141E2B]">
                Vehicle Overview
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                {vehicle.overview}
              </p>

              {vehicle.models && vehicle.models.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#8A6112] uppercase tracking-wider flex items-center gap-1.5 mr-1">
                    <Car className="w-4 h-4" />
                    Available Models:
                  </span>
                  {vehicle.models.map((m, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#E5DFD3] text-[#141E2B]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Ideal Travel Experiences */}
            <IdealTravelExperiences
              experiences={vehicle.idealTravelExperiences || vehicle.idealUseCases}
            />

            {/* Vehicle Feature Checklist Matrix */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-xl text-[#141E2B]">
                Vehicle Amenities & Features
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vehicle.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-3.5 rounded-xl bg-white border border-[#E5DFD3] shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#9E731B] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#1E293B] font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Info Sidebar Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <Card hoverEffect={false} className="p-6 bg-white border-[#E5DFD3] space-y-5 shadow-md">
              <h3 className="font-serif font-bold text-lg text-[#141E2B] border-b border-[#E5DFD3] pb-3">
                Quick Specifications
              </h3>

              <div className="space-y-3 text-xs text-[#475569]">
                <div className="flex justify-between gap-2 py-1.5 border-b border-[#E5DFD3]/70">
                  <span>Category:</span>
                  <span className="font-semibold text-[#8A6112] text-right">{vehicle.name}</span>
                </div>

                <div className="flex justify-between gap-2 py-1.5 border-b border-[#E5DFD3]/70">
                  <span>Seating Capacity:</span>
                  <span className="font-semibold text-[#141E2B] text-right">{vehicle.passengerCapacity} Passengers</span>
                </div>

                <div className="flex justify-between gap-2 py-1.5 border-b border-[#E5DFD3]/70">
                  <span>Luggage Space:</span>
                  <span className="font-semibold text-[#141E2B] text-right">{vehicle.luggageCapacity}</span>
                </div>

                <div className="flex justify-between gap-2 py-1.5 border-b border-[#E5DFD3]/70">
                  <span>Air Conditioning:</span>
                  <span className="font-semibold text-emerald-700 text-right">Climate Control AC</span>
                </div>

                <div className="flex justify-between gap-2 py-1.5">
                  <span>Permit Status:</span>
                  <span className="font-semibold text-emerald-700 text-right">All India & South India</span>
                </div>
              </div>

              <div className="pt-2">
                <Link to={`${ROUTES.REQUEST_QUOTE}?vehicle=${encodeURIComponent(vehicle.name)}`} className="block">
                  <Button variant="primary" size="md" className="w-full text-xs" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Request Quote for {vehicle.name}
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 2: Recommended Routes / Destinations */}
      <section className="py-16 bg-[#F3EFE6] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Recommended Destinations"
            title={`Top Routes to Travel in a ${vehicle.name}`}
            subtitle={`Explore popular outstation and pilgrimage routes frequently booked with our ${vehicle.name} fleet.`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Pre-filled Lead Capture Form */}
      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <UniversalEnquiryForm
          initialVehicle={vehicle.name}
          formTitle={`Enquire for ${vehicle.name} Rental`}
          formSubtitle={`Share your travel date and route details. Our travel desk will send a customized quote for ${vehicle.name}.`}
        />
      </section>

      {/* Section 4: Vehicle Specific FAQs */}
      {vehicle.faqs && vehicle.faqs.length > 0 && (
        <section className="py-16 bg-[#F3EFE6] border-y border-[#E5DFD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Vehicle FAQ"
              title={`Questions About Renting a ${vehicle.name}`}
            />

            <FAQAccordion items={vehicle.faqs} />
          </div>
        </section>
      )}

      {/* Section 5: Related Fleet */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Other Fleet Categories"
          title="Explore Other Vehicle Options"
          subtitle="Compare alternative vehicle categories available for your trip."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedVehicles.map((rv) => (
            <FleetCard key={rv.id} vehicle={rv} />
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

export default FleetCategoryPage;
