import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_DETAILS } from '@/constants/brand';

export const SplashScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('slc_splash_seen');
    if (!hasSeenSplash) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        sessionStorage.setItem('slc_splash_seen', 'true');
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F4] text-[#141E2B] px-4"
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="relative mb-6"
        >
          <div className="w-24 h-24 rounded-2xl bg-white border border-[#C89B3C]/50 flex items-center justify-center gold-border-glow shadow-xl overflow-hidden p-1.5">
            <img
              src={BRAND_DETAILS.logos.light}
              alt={BRAND_DETAILS.name}
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="font-serif font-bold text-2xl text-[#141E2B] mb-1"
        >
          {BRAND_DETAILS.name}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="text-xs text-[#8A6112] uppercase tracking-widest mb-6 font-semibold"
        >
          Premium Travel Partner Since {BRAND_DETAILS.establishedYear}
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '180px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="h-1 gold-gradient-bg rounded-full"
        />
      </motion.div>
    </AnimatePresence>
  );
};
