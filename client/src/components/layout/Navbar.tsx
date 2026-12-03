import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';
import { useContactModal } from '@/context/ContactModalContext';
import PillNav from '@/components/ui/PillNav';

export const Navbar: React.FC = () => {
  const { openCallModal, openWhatsAppModal } = useContactModal();

  const navItems = [
    { label: 'Home', href: ROUTES.HOME },
    { label: 'About', href: ROUTES.ABOUT },
    { label: 'Fleet', href: ROUTES.FLEET },
    { label: 'Services', href: ROUTES.SERVICES },
    { label: 'Destinations', href: ROUTES.DESTINATIONS },
    { label: 'Gallery', href: ROUTES.GALLERY },
    { label: 'FAQ', href: ROUTES.FAQ },
    { label: 'Contact', href: ROUTES.CONTACT },
  ];

  const logo = (
    <Link to={ROUTES.HOME} className="flex items-center gap-2.5 group cursor-pointer shrink-0" style={{ textDecoration: 'none' }}>
      <img
        src={BRAND_DETAILS.logos.light}
        alt={`${BRAND_DETAILS.name} Logo`}
        className="w-10 h-10 rounded-xl object-cover border border-[#E5DFD3] shadow-sm group-hover:scale-105 transition-transform shrink-0 bg-white"
      />
      <div className="flex flex-col leading-none">
        <span className="font-serif font-extrabold text-sm sm:text-base xl:text-lg tracking-wide text-[#141E2B] group-hover:text-[#9E731B] transition-colors whitespace-nowrap">
          {BRAND_DETAILS.name}
        </span>
        <span className="text-[9px] uppercase tracking-widest text-[#9E731B] font-semibold mt-0.5 whitespace-nowrap">
          Coimbatore
        </span>
      </div>
    </Link>
  );

  const rightSlot = (
    <div className="flex items-center gap-2">
      <Button
        variant="primary"
        size="sm"
        onClick={openCallModal}
        className="w-full lg:w-auto"
        leftIcon={<Phone className="w-3.5 h-3.5" />}
      >
        Call Us
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => openWhatsAppModal()}
        className="w-full lg:w-auto"
        leftIcon={<MessageSquare className="w-3.5 h-3.5 text-emerald-700" />}
      >
        WhatsApp
      </Button>
    </div>
  );

  return (
    <PillNav
      logo={logo}
      items={navItems}
      itemStyle="pill"
      hoverEffect="fill"
      indicator="dot"
      layout="split"
      surface="glass"
      size="md"
      bounce={0.25}
      stretch={0.35}
      collapse="auto"
      intro
      rightSlot={rightSlot}
    />
  );
};
