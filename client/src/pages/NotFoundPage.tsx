import React from 'react';
import { Link } from 'react-router-dom';
import { MetaHead } from '@/seo/MetaHead';
import { ROUTES } from '@/constants/routes';
import { Compass, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <MetaHead title="404 - Page Not Found" />
      <div className="pt-28 pb-20 min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 rounded-full bg-[#C89B3C]/12 border border-[#C89B3C]/35 flex items-center justify-center mb-6">
          <Compass className="w-10 h-10 text-[#9E731B] animate-spin" style={{ animationDuration: '20s' }} />
        </div>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-[#141E2B] mb-3">
          404 - Journey Took a Wrong Turn
        </h1>
        <p className="text-[#475569] text-sm md:text-base max-w-md mb-8">
          Looks like this journey took a wrong turn. The page you are looking for might have been moved or doesn't exist.
        </p>
        <Link to={ROUTES.HOME}>
          <Button variant="primary" size="lg" leftIcon={<Home className="w-4 h-4" />}>
            Return Home
          </Button>
        </Link>
      </div>
    </>
  );
};

export default NotFoundPage;
