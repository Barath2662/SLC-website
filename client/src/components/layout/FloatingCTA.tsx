import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';

export const FloatingCTA: React.FC = () => {
  const { openCallModal, openWhatsAppModal } = useContactModal();

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col space-y-3">
      {/* WhatsApp Button */}
      <button
        onClick={() => openWhatsAppModal()}
        aria-label="Chat on WhatsApp"
        title="Choose WhatsApp Number"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xl hover:bg-emerald-500 hover:scale-110 active:scale-95 transition-all cursor-pointer group border-2 border-emerald-400/70"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 fill-current group-hover:rotate-12 transition-transform" />
      </button>

      {/* Direct Call Button */}
      <button
        onClick={openCallModal}
        aria-label="Call Srii Lakshmi Cab"
        title="Choose a Number to Call"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full gold-gradient-bg text-[#141E2B] flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all cursor-pointer group border-2 border-[#DFBE6F] gold-border-glow"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-current group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
};
