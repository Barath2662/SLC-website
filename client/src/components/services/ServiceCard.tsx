import React from 'react';
import { Link } from 'react-router-dom';
import {
  Plane,
  Compass,
  Briefcase,
  Sparkles,
  Landmark,
  Users,
  ShieldCheck,
  GraduationCap,
  Building,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { ServiceItem } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

interface ServiceCardProps {
  service: ServiceItem;
}

const iconMap: Record<string, React.ReactNode> = {
  Plane: <Plane className="w-5 h-5 text-[#DFBE6F]" />,
  Compass: <Compass className="w-5 h-5 text-[#DFBE6F]" />,
  Briefcase: <Briefcase className="w-5 h-5 text-[#DFBE6F]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#DFBE6F]" />,
  Landmark: <Landmark className="w-5 h-5 text-[#DFBE6F]" />,
  Users: <Users className="w-5 h-5 text-[#DFBE6F]" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#DFBE6F]" />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-[#DFBE6F]" />,
  Building: <Building className="w-5 h-5 text-[#DFBE6F]" />,
  MapPin: <MapPin className="w-5 h-5 text-[#DFBE6F]" />,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const iconKey = service.iconName || service.icon || '';
  const iconComponent = iconMap[iconKey] || <Compass className="w-5 h-5 text-[#DFBE6F]" />;

  return (
    <Card className="flex flex-col h-full bg-white border-[#E5DFD3] hover:border-[#C89B3C]/60 transition-all duration-300 group overflow-hidden shadow-sm">
      {/* Image Banner */}
      <div className="relative h-48 w-full overflow-hidden bg-[#141E2B]">
        <img
          src={service.imageUrl}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1621]/85 via-[#141E2B]/25 to-transparent" />

        <div className="absolute bottom-3 left-3 p-2.5 rounded-xl bg-[#141E2B]/85 border border-[#DFBE6F]/40 backdrop-blur-md">
          {iconComponent}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-xl text-[#141E2B] group-hover:text-[#8A6112] transition-colors">
            {service.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
            {service.shortDescription}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-[#E5DFD3]">
          <Link to={`${ROUTES.SERVICES}/${service.slug}`} className="block w-full">
            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Service Details
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};
