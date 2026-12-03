import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { DestinationCard } from '@/components/destination/DestinationCard';
import { UniversalEnquiryForm } from '@/components/enquiry/UniversalEnquiryForm';
import { CTABanner } from '@/components/common/CTABanner';
import { DESTINATIONS_DATA } from '@/data/destinations';
import { PAGE_SEO_DATA } from '@/data/seo';

export const DestinationsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Hill Station', 'Pilgrimage', 'City / Outstation', 'Leisure & Theme Park'];

  const filteredDestinations = DESTINATIONS_DATA.filter((d) => {
    const matchesCategory = activeCategory === 'All' || d.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      d.name.toLowerCase().includes(q) ||
      d.slug.toLowerCase().includes(q) ||
      (d.routeLabel && d.routeLabel.toLowerCase().includes(q)) ||
      d.tagline.toLowerCase().includes(q) ||
      d.overview.toLowerCase().includes(q) ||
      d.attractions.some((a) => a.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <MetaHead
        title={PAGE_SEO_DATA.destinations.title}
        description={PAGE_SEO_DATA.destinations.description}
        keywords={PAGE_SEO_DATA.destinations.keywords}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Destinations' }]} variant="dark" />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block mb-3">
              South India Travel Guides
            </span>
            <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
              Explore Destinations from Coimbatore
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Plan bidirectional intercity cabs (Coimbatore ↔ Bangalore, Chennai, Cochin) and custom Tamil Nadu, Kerala, Karnataka & Andhra Pradesh tours to famous hill stations, revered temples, and heritage cities across South India.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search route or place (e.g. Bangalore, Chennai, Cochin, Ooty)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/12 backdrop-blur-md border border-white/25 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-[#DFBE6F] focus:ring-2 focus:ring-[#DFBE6F]/25"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs & Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'gold-gradient-bg text-[#141E2B] shadow-md font-bold'
                  : 'bg-white border border-[#E5DFD3] text-[#334155] hover:border-[#C89B3C] hover:text-[#141E2B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Destination Grid */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#E5DFD3] max-w-md mx-auto">
            <p className="text-[#475569] text-sm">No destinations found matching "{searchQuery}".</p>
          </div>
        )}
      </section>

      {/* Universal Travel Lead Form */}
      <section className="py-16 bg-[#F3EFE6] border-t border-[#E5DFD3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <UniversalEnquiryForm
            formTitle="Plan Your Destination Trip"
            formSubtitle="Tell us where you want to travel from Coimbatore. Our advisor will suggest the best route, vehicle option, and travel plan."
          />
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#F3EFE6] pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CTABanner />
        </div>
      </section>
    </>
  );
};

export default DestinationsPage;
