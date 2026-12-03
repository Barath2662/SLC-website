import React from 'react';
import {
  Plane,
  Briefcase,
  Heart,
  Mountain,
  Users,
  Building,
  GraduationCap,
  Sparkles,
  MapPin,
  Landmark,
  Compass,
  Bus as BusIcon,
  ShieldCheck,
} from 'lucide-react';

export interface IdealExperience {
  title: string;
  subtitle?: string;
  icon?: string;
}

interface IdealTravelExperiencesProps {
  experiences: (string | IdealExperience)[];
  title?: string;
  subtitle?: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Airport: <Plane className="w-5 h-5 text-[#9E731B]" />,
  'Airport Transfers': <Plane className="w-5 h-5 text-[#9E731B]" />,
  'Airport Drops': <Plane className="w-5 h-5 text-[#9E731B]" />,
  Business: <Briefcase className="w-5 h-5 text-[#9E731B]" />,
  'Business Travel': <Briefcase className="w-5 h-5 text-[#9E731B]" />,
  'Executive Travel': <Briefcase className="w-5 h-5 text-[#9E731B]" />,
  Couples: <Heart className="w-5 h-5 text-rose-600" />,
  'Couples & Small Families': <Heart className="w-5 h-5 text-rose-600" />,
  'Hill Stations': <Mountain className="w-5 h-5 text-emerald-700" />,
  'Hill Station Trips': <Mountain className="w-5 h-5 text-emerald-700" />,
  Families: <Users className="w-5 h-5 text-[#9E731B]" />,
  'Family Vacations': <Users className="w-5 h-5 text-[#9E731B]" />,
  'Large Groups': <Users className="w-5 h-5 text-[#9E731B]" />,
  'Road Trips': <Compass className="w-5 h-5 text-sky-700" />,
  'Weekend Getaways': <Compass className="w-5 h-5 text-sky-700" />,
  Corporate: <Building className="w-5 h-5 text-[#9E731B]" />,
  'Corporate Events': <Building className="w-5 h-5 text-[#9E731B]" />,
  'Corporate Transportation': <Building className="w-5 h-5 text-[#9E731B]" />,
  'School & College': <GraduationCap className="w-5 h-5 text-indigo-700" />,
  'School & Industrial': <GraduationCap className="w-5 h-5 text-indigo-700" />,
  School: <GraduationCap className="w-5 h-5 text-indigo-700" />,
  College: <GraduationCap className="w-5 h-5 text-indigo-700" />,
  'Industrial Visits': <Building className="w-5 h-5 text-sky-700" />,
  'Wedding Guests': <Sparkles className="w-5 h-5 text-[#9E731B]" />,
  'Wedding Transportation': <Sparkles className="w-5 h-5 text-[#9E731B]" />,
  'VIP Guests': <Sparkles className="w-5 h-5 text-[#9E731B]" />,
  'Luxury Tours': <Sparkles className="w-5 h-5 text-[#9E731B]" />,
  'Temple Tours': <Landmark className="w-5 h-5 text-amber-700" />,
  'Pilgrimage Tours': <Landmark className="w-5 h-5 text-amber-700" />,
  'Family Temple Tours': <Landmark className="w-5 h-5 text-amber-700" />,
  'Local Sightseeing': <MapPin className="w-5 h-5 text-[#9E731B]" />,
  'Short Trips': <MapPin className="w-5 h-5 text-[#9E731B]" />,
  'Budget Travel': <ShieldCheck className="w-5 h-5 text-emerald-700" />,
  'Senior Citizen Comfort': <Heart className="w-5 h-5 text-rose-600" />,
  'Large Events': <BusIcon className="w-5 h-5 text-[#9E731B]" />,
  'Tour Packages': <Compass className="w-5 h-5 text-sky-700" />,
  Tours: <Compass className="w-5 h-5 text-sky-700" />,
};

export const IdealTravelExperiences: React.FC<IdealTravelExperiencesProps> = ({
  experiences,
  title = 'Ideal Travel Experiences',
  subtitle = 'Specially recommended for these travel purposes based on passenger capacity, luggage space, and terrain comfort.',
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#141E2B]">{title}</h3>
        {subtitle && <p className="text-xs sm:text-sm text-[#475569] mt-1">{subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {experiences.map((item, idx) => {
          const itemTitle = typeof item === 'string' ? item : item.title;
          const itemSub = typeof item === 'string' ? undefined : item.subtitle;
          const icon = ICON_MAP[itemTitle] || <Compass className="w-5 h-5 text-[#9E731B]" />;

          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white border border-[#E5DFD3] hover:border-[#C89B3C]/60 shadow-xs hover:shadow-md transition-all flex items-center space-x-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] group-hover:border-[#C89B3C]/40 flex items-center justify-center shrink-0 transition-colors">
                {icon}
              </div>
              <div className="space-y-0.5 min-w-0">
                <h4 className="font-serif font-bold text-sm text-[#141E2B] group-hover:text-[#8A6112] transition-colors">
                  {itemTitle}
                </h4>
                {itemSub && <p className="text-[11px] text-[#64748B] leading-snug">{itemSub}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
