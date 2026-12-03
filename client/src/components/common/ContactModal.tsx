import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageSquare, ExternalLink, ChevronRight } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';
import { BRAND_DETAILS } from '@/constants/brand';

const NUMBERS = [
  { raw: '8148251567', display: '+91 81482 51567' },
  { raw: '9443914314', display: '+91 94439 14314' },
  { raw: '8012781549', display: '+91 80127 81549' },
];

export const ContactModal: React.FC = () => {
  const { modalType, customMessage, closeModal } = useContactModal();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (modalType) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalType, closeModal]);

  if (!modalType) return null;

  const isCall = modalType === 'call';
  const defaultMsg = BRAND_DETAILS.whatsapp.defaultMessage;
  const messageToUse = customMessage || defaultMsg;

  const handleSelectNumber = (rawNumber: string) => {
    if (isCall) {
      window.location.href = `tel:+91${rawNumber}`;
    } else {
      const waUrl = `https://wa.me/91${rawNumber}?text=${encodeURIComponent(messageToUse)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
    closeModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 bg-[#141E2B]/70 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal / Bottom Sheet Box */}
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full max-w-lg bg-white border border-[#E5DFD3] rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4 mb-6">
            <div className="flex items-center space-x-3">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isCall
                    ? 'bg-[#C89B3C]/15 border border-[#C89B3C]/35 text-[#8A6112]'
                    : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                }`}
              >
                {isCall ? <Phone className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-[#141E2B]">
                  {isCall ? 'Choose a Number to Call' : 'Choose WhatsApp Number'}
                </h3>
                <p className="text-xs text-[#475569]">
                  {isCall
                    ? 'Tap any 24×7 travel desk number below to call directly.'
                    : 'Select a WhatsApp number to start an instant chat.'}
                </p>
              </div>
            </div>

            <button
              onClick={closeModal}
              aria-label="Close modal"
              className="p-2 rounded-full bg-[#FAF8F4] border border-[#E5DFD3] text-[#475569] hover:text-[#141E2B] hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 3 Number Cards */}
          <div className="space-y-3">
            {NUMBERS.map((num) => (
              <button
                key={num.raw}
                onClick={() => handleSelectNumber(num.raw)}
                className="w-full text-left p-4 rounded-2xl bg-[#FAF8F4] border border-[#E5DFD3] hover:border-[#C89B3C] hover:bg-white shadow-xs hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isCall
                        ? 'bg-[#C89B3C]/15 text-[#8A6112] group-hover:bg-[#C89B3C] group-hover:text-[#141E2B]'
                        : 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white'
                    }`}
                  >
                    {isCall ? <Phone className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
                  </div>

                  <div>
                    <span className="font-serif font-bold text-base sm:text-lg text-[#141E2B] group-hover:text-[#8A6112] transition-colors block">
                      {num.display}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-[#64748B] group-hover:text-[#8A6112] transition-colors shrink-0">
                  <span className="text-xs font-semibold hidden sm:inline">
                    {isCall ? 'Call Now' : 'Chat'}
                  </span>
                  {isCall ? <ChevronRight className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                </div>
              </button>
            ))}
          </div>

          <p className="text-[11px] text-[#64748B] text-center mt-6">
            Available 24×7 for bookings, enquiries & outstation assistance.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
