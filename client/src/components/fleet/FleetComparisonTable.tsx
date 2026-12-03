import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { FLEET_DATA } from '@/data/fleet';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export const FleetComparisonTable: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6112] px-3 py-1 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 inline-block">
          Side-by-Side Comparison
        </span>
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#141E2B]">
          Compare Vehicle Capacities & Ideal Uses
        </h2>
        <p className="text-xs sm:text-sm text-[#475569]">
          Compare passenger capacities, luggage limits, and ideal use cases to select the right vehicle category for your group.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E5DFD3] bg-white shadow-md">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#141E2B] border-b border-[#283C54] text-[#F3D991] font-serif font-bold text-sm">
              <th className="p-4 min-w-[200px]">Vehicle Category</th>
              <th className="p-4 min-w-[110px]">Capacity</th>
              <th className="p-4 min-w-[170px]">Luggage Volume</th>
              <th className="p-4 min-w-[280px]">Ideal Travel Experiences</th>
              <th className="p-4 min-w-[130px] text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD3] text-[#334155]">
            {FLEET_DATA.map((v) => {
              const experiences = v.idealTravelExperiences || v.idealUseCases;
              return (
                <tr key={v.id} className="hover:bg-[#FAF8F4] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={v.imageUrl}
                        alt={v.name}
                        className="w-11 h-11 rounded-lg object-cover border border-[#E5DFD3] shrink-0"
                        loading="lazy"
                      />
                      <div>
                        <span className="block font-serif font-bold text-sm text-[#141E2B]">{v.name}</span>
                        <span className="text-[11px] text-[#334155] font-medium line-clamp-1">{v.tagline}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-bold text-[#7A540E] whitespace-nowrap">
                    {v.passengerCapacity} Seats
                  </td>
                  <td className="p-4 text-[#1E293B] font-medium">
                    {v.luggageCapacity}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {experiences.slice(0, 3).map((use: string, i: number) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-md bg-[#F5F0E6] border border-[#DDD4C3] text-[11px] font-medium text-[#141E2B] inline-flex items-center space-x-1"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#8A6112] shrink-0" />
                          <span>{use}</span>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <Link to={`${ROUTES.REQUEST_QUOTE}?vehicle=${encodeURIComponent(v.name)}`}>
                      <Button variant="outline" size="sm" className="text-[11px] px-3 py-1.5" rightIcon={<ArrowRight className="w-3 h-3" />}>
                        Enquire
                      </Button>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
