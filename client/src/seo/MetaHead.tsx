import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BRAND_DETAILS } from '@/constants/brand';

interface MetaHeadProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  keywords?: string[];
  type?: string;
}

export const MetaHead: React.FC<MetaHeadProps> = ({
  title,
  description,
  canonicalUrl,
  ogImage = BRAND_DETAILS.logos.dark,
  keywords,
  type = 'website',
}) => {
  const pageTitle = title
    ? `${title} | ${BRAND_DETAILS.name}`
    : `${BRAND_DETAILS.name} | Premium Cab & South India Tour Service in Coimbatore Since 2007`;

  const pageDescription =
    description ||
    'Srii Lakshmi Cab offers Coimbatore taxi services, airport transfers, Bangalore/Chennai/Cochin to Coimbatore cabs, Tamil Nadu, Kerala, Karnataka & Andhra Pradesh tours, Tempo Travellers, Force Urbania & Tourist Buses.';

  const currentUrl =
    canonicalUrl ||
    (typeof window !== 'undefined'
      ? `${BRAND_DETAILS.siteUrl}${window.location.pathname}`
      : BRAND_DETAILS.siteUrl);

  const keywordString = keywords
    ? keywords.join(', ')
    : 'Srii Lakshmi Cab, Cab Service in Coimbatore, South India Tour, Tamil Nadu Tour, Kerala Tour, Karnataka Tour, Andhra Tour, Bangalore to Coimbatore Cab, Chennai to Coimbatore Cab, Cochin to Coimbatore Cab, Tempo Traveller Coimbatore, Force Urbania Coimbatore';

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={keywordString} />
      <meta name="robots" content="index, follow" />
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Coimbatore, Tamil Nadu" />
      <meta name="geo.position" content={`${BRAND_DETAILS.address.latitude};${BRAND_DETAILS.address.longitude}`} />
      <link rel="canonical" href={currentUrl} />

      {/* OpenGraph Tags */}
      <meta property="og:site_name" content={BRAND_DETAILS.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};
