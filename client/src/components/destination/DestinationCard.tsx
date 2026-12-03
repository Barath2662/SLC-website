import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { DestinationItem } from '@/types';
import { Card } from '@/components/ui/Card';
import { ROUTES } from '@/constants/routes';

export interface DestinationCardProps {
  destination: DestinationItem;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <Card className="flex flex-col h-full group bg-white border-[#E5DFD3] hover:border-[#C89B3C]/60 shadow-sm">
      <div className="relative h-52 w-full overflow-hidden bg-[#141E2B]">
        <img
          src={destination.heroImage}
          alt={`Coimbatore to ${destination.name} cab rental`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/85 via-[#141E2B]/20 to-transparent" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-[#141E2B]/85 backdrop-blur-md border border-[#DFBE6F]/45 text-[#F3D991] px-3 py-1 rounded-full text-[11px] font-semibold">
          {destination.category}
        </div>

        {/* Distance Badge */}
        <div className="absolute bottom-3 right-3 bg-[#141E2B]/85 backdrop-blur-md text-slate-100 px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center space-x-1.5 border border-white/15">
          <Clock className="w-3 h-3 text-[#DFBE6F] shrink-0" />
          <span>{destination.distanceFromCoimbatore} • {destination.travelTime}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center space-x-1.5 text-xs text-[#8A6112] font-semibold mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{destination.routeLabel || 'From Coimbatore'}</span>
          </div>

          <h3 className="font-serif font-bold text-xl text-[#141E2B] group-hover:text-[#8A6112] transition-colors mb-2">
            {destination.name}
          </h3>

          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2">
            {destination.tagline}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E5DFD3] flex items-center justify-between gap-2">
          <span className="text-xs text-[#64748B] font-medium truncate">
            Best: {destination.bestTimeToVisit}
          </span>
          <Link
            to={`${ROUTES.DESTINATIONS}/${destination.slug}`}
            className="inline-flex items-center space-x-1 text-xs font-bold text-[#8A6112] hover:text-[#141E2B] group-hover:translate-x-1 transition-all shrink-0"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
};
