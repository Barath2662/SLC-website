import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingCTA } from './FloatingCTA';
import { SplashScreen } from '@/components/common/SplashScreen';
import { ContactModal } from '@/components/common/ContactModal';
import { SchemaOrg } from '@/seo/SchemaOrg';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141E2B] font-sans antialiased selection:bg-[#C89B3C] selection:text-[#141E2B] transition-colors duration-300">
      {/* Session Splash Screen */}
      <SplashScreen />

      {/* Schema.org LocalBusiness structured data */}
      <SchemaOrg />

      {/* Primary Sticky Header */}
      <Navbar />

      {/* Main Page Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Floating Action CTA Buttons */}
      <FloatingCTA />

      {/* Global Call & WhatsApp Selection Modal */}
      <ContactModal />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
