import React, { useState } from 'react';
import { Eye, Image as ImageIcon } from 'lucide-react';
import { MetaHead } from '@/seo/MetaHead';
import { SchemaOrg } from '@/seo/SchemaOrg';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { LightboxModal } from '@/components/gallery/LightboxModal';
import { UniversalEnquiryForm } from '@/components/enquiry/UniversalEnquiryForm';
import { CTABanner } from '@/components/common/CTABanner';
import { GALLERY_DATA } from '@/data/gallery';
import { PAGE_SEO_DATA } from '@/data/seo';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const categories = ['All', 'Fleet', 'Customer Trips', 'Destinations', 'Wedding Travel', 'Corporate Travel'];

  const filteredImages = GALLERY_DATA.filter((img) => {
    if (activeCategory === 'All') return true;
    return img.category === activeCategory;
  });

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <MetaHead
        title={PAGE_SEO_DATA.gallery.title}
        description={PAGE_SEO_DATA.gallery.description}
        keywords={PAGE_SEO_DATA.gallery.keywords}
      />
      <SchemaOrg schemaType="LocalBusiness" />

      {/* Hero Banner */}
      <div className="pt-28 pb-16 dark-hero-bg border-b border-[#C89B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Gallery' }]} variant="dark" />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3D991] px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#DFBE6F]/35 inline-block mb-3">
              Photo Showcase & Memories
            </span>
            <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
              Srii Lakshmi Cab Gallery
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore authentic photos of our executive fleet, customer hill station trips, wedding guest transportation, and South Indian travel destinations.
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs & Masonry Grid */}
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

        {filteredImages.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((img, idx) => (
              <div
                key={img.id}
                role="button"
                tabIndex={0}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-[#141E2B] border border-[#E5DFD3] hover:border-[#C89B3C]/60 shadow-md hover:shadow-xl cursor-pointer transition-all duration-300"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/92 via-[#141E2B]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <span className="self-start text-[10px] font-bold uppercase tracking-wider text-[#F3D991] px-2.5 py-1 rounded-full bg-[#141E2B]/80 border border-[#DFBE6F]/35 backdrop-blur-sm">
                    {img.category}
                  </span>

                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-base text-white group-hover:text-[#F3D991] transition-colors">
                        {img.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-1">{img.caption}</p>
                    </div>

                    <div className="w-8 h-8 rounded-full gold-gradient-bg text-[#141E2B] flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E5DFD3] max-w-md mx-auto space-y-3 shadow-xs">
            <ImageIcon className="w-10 h-10 text-[#94A3B8] mx-auto" />
            <h3 className="font-serif font-bold text-lg text-[#141E2B]">New Memories Coming Soon</h3>
            <p className="text-xs text-[#64748B]">Photos for this category will be uploaded shortly.</p>
          </div>
        )}
      </section>

      <LightboxModal
        items={filteredImages}
        currentIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setSelectedIndex(idx)}
      />

      {/* Universal Travel Lead Form */}
      <section className="py-16 bg-[#F3EFE6] border-t border-[#E5DFD3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <UniversalEnquiryForm
            formTitle="Plan Your Next Trip With Us"
            formSubtitle="Inspired by our travel gallery? Fill in your trip details and let our travel advisor customize the perfect travel plan for you."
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

export default GalleryPage;
