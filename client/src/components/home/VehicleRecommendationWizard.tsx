import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Luggage, MapPin, ArrowRight, RefreshCw, Car } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export const VehicleRecommendationWizard: React.FC = () => {
  const [passengers, setPassengers] = useState<number | null>(null);
  const [luggage, setLuggage] = useState<string | null>(null);
  const [tripType, setTripType] = useState<string | null>(null);

  const getRecommendation = () => {
    if (!passengers) return null;

    if (passengers <= 4) {
      if (luggage === 'Heavy' || tripType === 'Outstation / Hill Station') {
        return {
          vehicle: 'Sedan (Dzire / Etios)',
          quoteValue: 'Sedan',
          slug: 'sedan',
          reason: 'Provides smooth highway stability, climate control AC, and deep boot space for heavy luggage.',
        };
      }
      return {
        vehicle: 'Hatchback',
        quoteValue: 'Hatchback',
        slug: 'hatchback',
        reason: 'Economical, compact, and ideal for local city navigation and short outstation runs.',
      };
    }

    if (passengers <= 7) {
      if (tripType === 'Temple Tour / Senior Citizens') {
        return {
          vehicle: 'MVP (Innova Crysta)',
          quoteValue: 'MVP',
          slug: 'mvp',
          reason: 'Low step-in height, comfortable captain seating, and smooth suspension ideal for elderly family members.',
        };
      }
      return {
        vehicle: 'SUV (Ertiga / Carens / Innova)',
        quoteValue: 'SUV',
        slug: 'suv',
        reason: 'High ground clearance, powerful hill torque, and dual AC vents perfect for Ooty & Valparai hairpin bends.',
      };
    }

    if (passengers <= 17) {
      return {
        vehicle: 'Tempo Traveller (9 / 13 / 17 Seater)',
        quoteValue: 'Tempo Traveller',
        slug: 'tempo-traveller',
        reason: 'High headroom, 2×1 pushback leather recliners, and separate rear boot space so your whole family travels together.',
      };
    }

    if (passengers <= 21) {
      return {
        vehicle: 'Force Urbania Luxury (13 / 16 Seater)',
        quoteValue: 'Force Urbania',
        slug: 'force-urbania',
        reason: 'European monocoque air-suspension van with panoramic sealed glass windows, ideal for VIP delegations & weddings.',
      };
    }

    if (passengers <= 35) {
      return {
        vehicle: 'Mini Bus (35 Seater)',
        quoteValue: 'Mini Bus',
        slug: 'mini-bus',
        reason: 'Speed-governed, spacious medium bus ideal for college industrial visits and factory staff routes.',
      };
    }

    return {
      vehicle: 'Luxury Tourist Bus (55 Seater)',
      quoteValue: 'Luxury Tourist Bus',
      slug: 'bus',
      reason: 'Air-suspension 55-seater luxury coach with under-floor luggage bay for wedding parties & temple packages.',
    };
  };

  const rec = getRecommendation();

  const handleReset = () => {
    setPassengers(null);
    setLuggage(null);
    setTripType(null);
  };

  const passengerOptions = [
    { value: 4, label: '1–4 People' },
    { value: 7, label: '5–7 People' },
    { value: 17, label: '8–17 People' },
    { value: 21, label: '18–21 People' },
    { value: 35, label: '22–35 Group' },
    { value: 55, label: '36–55 Bus' },
  ];

  return (
    <Card hoverEffect={false} className="p-5 sm:p-8 lg:p-10 bg-white border-[#E5DFD3] rounded-3xl shadow-xl gold-border-glow">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6112] px-3 py-1 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 inline-block">
            Journey Concierge
          </span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#141E2B]">
            Find Your Perfect Vehicle
          </h3>
          <p className="text-xs sm:text-sm text-[#475569]">
            Answer 3 quick questions to receive a tailored vehicle match for your group.
          </p>
        </div>

        {/* Question 1: Passengers */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider flex items-center space-x-2">
            <Users className="w-4 h-4 text-[#9E731B] shrink-0" />
            <span>1. How many passengers are travelling?</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {passengerOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPassengers(opt.value)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  passengers === opt.value
                    ? 'gold-gradient-bg text-[#141E2B] font-bold shadow-sm border-[#B08227]'
                    : 'bg-[#FAF8F4] border-[#E5DFD3] text-[#334155] hover:border-[#C89B3C] hover:text-[#141E2B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question 2: Luggage */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider flex items-center space-x-2">
            <Luggage className="w-4 h-4 text-[#9E731B] shrink-0" />
            <span>2. What is your luggage volume?</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {['Light (Handbags)', 'Moderate (2-3 Bags)', 'Heavy (Multiple Suitcases)'].map((opt) => {
              const key = opt.split(' ')[0];
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setLuggage(key)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    luggage === key
                      ? 'gold-gradient-bg text-[#141E2B] font-bold shadow-sm border-[#B08227]'
                      : 'bg-[#FAF8F4] border-[#E5DFD3] text-[#334155] hover:border-[#C89B3C] hover:text-[#141E2B]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question 3: Trip Type */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-[#9E731B] shrink-0" />
            <span>3. What type of journey is this?</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {['Local City Trip', 'Airport Transfer', 'Outstation / Hill Station', 'Temple Tour / Senior Citizens'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTripType(type)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  tripType === type
                    ? 'gold-gradient-bg text-[#141E2B] font-bold shadow-sm border-[#B08227]'
                    : 'bg-[#FAF8F4] border-[#E5DFD3] text-[#334155] hover:border-[#C89B3C] hover:text-[#141E2B]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Recommendation Result Card */}
        {rec && (
          <div className="pt-4 border-t border-[#E5DFD3] animate-in fade-in duration-300">
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#FAF6EC] via-[#F6F2EA] to-white border border-[#C89B3C]/45 space-y-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <Car className="w-5 h-5 text-[#9E731B]" />
                  <span className="text-xs uppercase tracking-widest text-[#8A6112] font-bold">
                    Recommended Vehicle
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-[#475569] hover:text-[#8A6112] flex items-center space-x-1 cursor-pointer font-medium"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <h4 className="font-serif font-extrabold text-xl sm:text-2xl text-[#141E2B]">
                {rec.vehicle}
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{rec.reason}</p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link to={`${ROUTES.FLEET}/${rec.slug}`} className="w-full sm:w-auto">
                  <Button variant="primary" size="sm" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    View {rec.vehicle} Specs
                  </Button>
                </Link>

                <Link to={`${ROUTES.REQUEST_QUOTE}?vehicle=${encodeURIComponent(rec.quoteValue)}`} className="w-full sm:w-auto">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto">
                    Request Travel Quote
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
