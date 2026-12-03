import React from 'react';
import { Award, ShieldCheck, MapPin, Users, Clock } from 'lucide-react';
import { StatisticCounter } from '@/components/common/StatisticCounter';
import { BRAND_DETAILS } from '@/constants/brand';

export const TrustBar: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatisticCounter
          value={BRAND_DETAILS.experienceYears}
          label="Years Experience"
          description={`Serving since ${BRAND_DETAILS.establishedYear}`}
          icon={<Award className="w-5 h-5" />}
        />

        <StatisticCounter
          value="9+"
          label="Vehicle Types"
          description="Hatchback to Bus"
          icon={<Users className="w-5 h-5" />}
        />

        <StatisticCounter
          value="100%"
          label="South India"
          description="TN, KL, KA, AP Coverage"
          icon={<MapPin className="w-5 h-5" />}
        />

        <StatisticCounter
          value="100%"
          label="Safe & Verified"
          description="Professional Drivers"
          icon={<ShieldCheck className="w-5 h-5" />}
        />

        <StatisticCounter
          value="24×7"
          label="Travel Desk"
          description="Instant Assistance"
          icon={<Clock className="w-5 h-5" />}
          className="col-span-2 lg:col-span-1"
        />
      </div>
    </section>
  );
};
