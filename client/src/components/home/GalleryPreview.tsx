import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';
import { LightboxModal } from '@/components/gallery/LightboxModal';
import { GALLERY_DATA } from '@/data/gallery';

export const GalleryPreview: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const previewItems = GALLERY_DATA.slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-[#F3EFE6] border-y border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6112] px-3 py-1 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 inline-block mb-3">
              Photo Showcase
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-[#141E2B] tracking-tight">
              Srii Lakshmi Cab Gallery
            </h2>
          </div>

          <div>
            <Link to={ROUTES.GALLERY}>
              <Button variant="outline" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View Full Photo Gallery
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewItems.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setLightboxOpen(true);
              }}
              className="group relative h-64 w-full text-left rounded-2xl overflow-hidden bg-[#141E2B] border border-[#E5DFD3] hover:border-[#C89B3C]/60 shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              <img
                src={img.imageUrl}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/92 via-[#141E2B]/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <span className="self-start text-[10px] font-bold uppercase tracking-wider text-[#F3D991] px-2.5 py-1 rounded-full bg-[#141E2B]/80 border border-[#DFBE6F]/35 backdrop-blur-sm">
                  {img.category}
                </span>

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-white group-hover:text-[#F3D991] transition-colors">
                    {img.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full gold-gradient-bg text-[#141E2B] flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={previewItems}
        currentIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setSelectedIndex}
      />
    </section>
  );
};
