import React from 'react';
import { ShieldCheck, Clock, Award, Users, MapPin, Sparkles } from 'lucide-react';
import PixelCard from '@/components/ui/PixelCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { BRAND_DETAILS } from '@/constants/brand';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Award className="w-6 h-6 text-[#9E731B]" />,
      title: `${BRAND_DETAILS.experienceYears} Years of Legacy`,
      description: `Serving Coimbatore and South India since ${BRAND_DETAILS.establishedYear} with zero compromise on safety and comfort.`,
    },
    {
      icon: <Users className="w-6 h-6 text-[#9E731B]" />,
      title: 'Senior Highway Chauffeurs',
      description: 'Professional, courteous drivers trained for hill roads (Ooty 36 hairpin bends) and long outstation trips.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-700" />,
      title: 'Sanitized Luxury Fleet',
      description: 'Hatchbacks to 55-seater tourist buses with climate control AC and pristine clean interiors.',
    },
    {
      icon: <Clock className="w-6 h-6 text-[#9E731B]" />,
      title: '24×7 Instant Dispatch',
      description: 'Guaranteed punctual pickups at CJB Airport, Coimbatore Junction, Singanallur, and city hotels.',
    },
    {
      icon: <MapPin className="w-6 h-6 text-[#9E731B]" />,
      title: 'All-India & State Permits',
      description: 'Fully permitted commercial vehicles equipped with toll tags for seamless interstate travel.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#9E731B]" />,
      title: 'Transparent Pricing',
      description: 'Honest communication with no hidden hikes or unexpected surprise charges.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F3EFE6] border-y border-[#E5DFD3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="The Srii Lakshmi Advantage"
          title={`Why South India Chooses Us Since ${BRAND_DETAILS.establishedYear}`}
          subtitle="Built on trust, punctuality, and fleet quality—here is why thousands of families and corporates choose Srii Lakshmi Cab."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <PixelCard
              key={idx}
              colors={['#c89b3c', '#dfbe6f', '#9e731b', '#b08227']}
              glowColor="#c89b3c"
              gap={6}
              pixelSize={2}
              speed={40}
              revealDuration={500}
              spotlight={0.55}
              glow={0.3}
              opacity={0.25}
              fade={0.65}
              trigger="hover"
              radius={16}
              clickPulse
              intro
              theme="light"
              className="group h-full border border-[#E5DFD3] hover:border-[#C89B3C]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ background: '#FFFFFF' }}
            >
              <div className="p-6 space-y-3 h-full">
                <div className="w-12 h-12 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/25 flex items-center justify-center group-hover:bg-[#C89B3C]/20 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-serif font-bold text-lg text-[#141E2B]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
};
