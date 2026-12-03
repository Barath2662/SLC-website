import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { Button } from '@/components/ui/Button';

export const OfficeMap: React.FC = () => {
  const lat = BRAND_DETAILS.address.latitude;
  const lng = BRAND_DETAILS.address.longitude;

  const minLon = (lng - 0.003).toFixed(7);
  const minLat = (lat - 0.003).toFixed(7);
  const maxLon = (lng + 0.003).toFixed(7);
  const maxLat = (lat + 0.003).toFixed(7);

  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div className="rounded-3xl overflow-hidden border border-[#E5DFD3] bg-white shadow-lg relative">
      {/* Interactive Map Embed Frame centered on exact coordinates */}
      <div className="relative w-full h-[320px] sm:h-[360px] bg-[#F3EFE6] overflow-hidden">
        <iframe
          title="Srii Lakshmi Cab Location Map"
          src={embedUrl}
          className="w-full h-full border-0"
          loading="lazy"
        />
      </div>

      {/* Map Info Footer */}
      <div className="p-5 sm:p-6 bg-white border-t border-[#E5DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/35 flex items-center justify-center text-[#8A6112] shrink-0 mt-0.5">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-[#141E2B] text-base">{BRAND_DETAILS.name}</h3>
            <p className="text-xs text-[#475569] leading-relaxed max-w-md">{BRAND_DETAILS.address.full}</p>
          </div>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 w-full sm:w-auto"
        >
          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
            leftIcon={<Navigation className="w-4 h-4 text-[#8A6112]" />}
            rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
          >
            Get Directions
          </Button>
        </a>
      </div>
    </div>
  );
};
