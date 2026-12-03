import React from 'react';
import { Car, Send, CheckCircle2, Smile } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/common/SectionHeading';

export const JourneyTimeline: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Choose Vehicle',
      description: 'Select your preferred vehicle category or use our interactive vehicle wizard.',
      icon: <Car className="w-6 h-6 text-[#9E731B]" />,
    },
    {
      number: '02',
      title: 'Share Trip Details',
      description: 'Fill out our quick enquiry form or message us directly on WhatsApp or Phone.',
      icon: <Send className="w-6 h-6 text-[#9E731B]" />,
    },
    {
      number: '03',
      title: 'Receive Confirmation',
      description: 'Our travel advisor contacts you with the best vehicle recommendation & travel plan.',
      icon: <CheckCircle2 className="w-6 h-6 text-[#9E731B]" />,
    },
    {
      number: '04',
      title: 'Enjoy Your Journey',
      description: 'Your verified driver arrives punctually for a safe, comfortable South India trip.',
      icon: <Smile className="w-6 h-6 text-[#9E731B]" />,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F4] border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Simple 4-Step Process"
          title="How Your Journey Begins"
          subtitle="Booking travel with Srii Lakshmi Cab is effortless, transparent, and completely personal."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <Card key={idx} className="p-6 relative bg-white border-[#E5DFD3] flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C89B3C]/12 border border-[#C89B3C]/30 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-serif font-extrabold text-3xl text-[#C89B3C]/35">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-[#141E2B] mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
