import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ContactModalProvider } from '@/context/ContactModalContext';
import { AppRoutes } from '@/routes/AppRoutes';

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <ContactModalProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ContactModalProvider>
    </HelmetProvider>
  );
};

export default App;
