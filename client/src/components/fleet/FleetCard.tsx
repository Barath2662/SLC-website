import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Luggage, ArrowRight, CheckCircle2, Car } from 'lucide-react';
import { VehicleCategory } from '@/types';
import ReflectiveCard from '@/components/ui/ReflectiveCard';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

interface FleetCardExtended extends VehicleCategory {
  models?: string[];
  idealTravelExperiences?: string[];
}

interface FleetCardProps {
  vehicle: FleetCardExtended;
}

export const FleetCard: React.FC<FleetCardProps> = ({ vehicle }) => {
  const experiences = vehicle.idealTravelExperiences ?? vehicle.idealUseCases;

  return (
    <ReflectiveCard
      tint="#ffffff"
      metalness={0.2}
      roughness={0}
      blurStrength={0}
      shine={0.35}
      glare={0.15}
      grayscale={0}
      warp={0}
      warpScale={1}
      bevel={1}
      tiltStrength={5}
      radius={20}
      enableTilt
      intro
      className="h-full flex flex-col"
    >
      <div
        className="flex flex-col h-full overflow-hidden"
        style={{
          background: '#FFFFFF',
          border: '1px solid #E5DFD3',
          borderRadius: 20,
        }}
      >
        {/* Image Banner */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#141E2B]">
          <img
            src={vehicle.imageUrl}
            alt={`Srii Lakshmi Cab ${vehicle.name}`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/75 via-transparent to-transparent" />

          {/* Capacity Badges */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#141E2B]/90 border border-[#DFBE6F]/55 backdrop-blur-md shrink-0">
              <Users className="w-3.5 h-3.5 text-[#F3D991]" />
              <span className="font-semibold text-white">{vehicle.passengerCapacity} Seats</span>
            </div>
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#141E2B]/85 border border-white/25 backdrop-blur-md min-w-0">
              <Luggage className="w-3.5 h-3.5 text-[#DFBE6F] shrink-0" />
              <span className="text-[11px] text-white font-medium truncate">{vehicle.luggageCapacity}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-serif font-bold text-xl text-[#141E2B] hover:text-[#7A540E] transition-colors">
                {vehicle.name}
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A540E] px-2.5 py-0.5 rounded bg-[#C89B3C]/16 border border-[#C89B3C]/45 shrink-0 mt-1">
                AC Luxury
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
              {vehicle.tagline}
            </p>

            {/* Models list */}
            {vehicle.models && vehicle.models.length > 0 && (
              <div className="pt-0.5 flex items-start space-x-1.5">
                <Car className="w-3.5 h-3.5 text-[#8A6112] shrink-0 mt-0.5" />
                <span className="text-xs text-[#1E293B] font-semibold leading-snug">
                  {vehicle.models.join(' · ')}
                </span>
              </div>
            )}

            {/* Travel Experiences */}
            <div className="pt-1.5 space-y-1.5">
              <span className="text-[11px] font-bold text-[#7A540E] uppercase tracking-wider block">
                Ideal For:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {experiences.slice(0, 4).map((exp, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-[#F5F0E6] border border-[#DDD4C3] text-[#141E2B] font-semibold inline-flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#8A6112] shrink-0" />
                    <span>{exp}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-[#E5DFD3] grid grid-cols-2 gap-2">
            <Link to={`${ROUTES.FLEET}/${vehicle.slug}`} className="block">
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Specs
              </Button>
            </Link>
            <Link to={`${ROUTES.REQUEST_QUOTE}?vehicle=${encodeURIComponent(vehicle.name)}`} className="block">
              <Button variant="primary" size="sm" className="w-full text-xs">
                Get Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </ReflectiveCard>
  );
};
