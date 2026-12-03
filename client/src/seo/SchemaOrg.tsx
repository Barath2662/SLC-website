import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BRAND_DETAILS } from '@/constants/brand';

interface SchemaOrgProps {
  schemaType?: 'LocalBusiness' | 'Organization' | 'Service' | 'FAQPage' | 'BreadcrumbList';
  data?: Record<string, unknown>;
  breadcrumbs?: Array<{ name: string; item: string }>;
  faqs?: Array<{ question: string; answer: string }>;
}

export const SchemaOrg: React.FC<SchemaOrgProps> = ({
  schemaType = 'LocalBusiness',
  data,
  breadcrumbs,
  faqs,
}) => {
  let schemaData: Record<string, unknown> = {};

  if (schemaType === 'BreadcrumbList' && breadcrumbs) {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.item.startsWith('http') ? b.item : `${BRAND_DETAILS.siteUrl}${b.item}`,
      })),
    };
  } else if (schemaType === 'FAQPage' && faqs) {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };
  } else {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': ['TaxiService', 'TravelAgency'],
      '@id': `${BRAND_DETAILS.siteUrl}/#organization`,
      name: BRAND_DETAILS.name,
      legalName: BRAND_DETAILS.name,
      url: BRAND_DETAILS.siteUrl,
      logo: BRAND_DETAILS.logos.light,
      image: BRAND_DETAILS.logos.dark,
      description:
        'Srii Lakshmi Cab provides 24x7 cab rentals, airport transfers, Bangalore/Chennai/Cochin to Coimbatore intercity taxis, Tamil Nadu, Kerala, Karnataka & Andhra Pradesh tours, Tempo Travellers (9/13/17), Force Urbania (13/16), and 55-seater tourist buses since 2007.',
      telephone: BRAND_DETAILS.phones[0].display,
      email: BRAND_DETAILS.email,
      sameAs: [
        BRAND_DETAILS.socials.googleProfile,
        BRAND_DETAILS.socials.instagram,
        BRAND_DETAILS.socials.facebook,
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${BRAND_DETAILS.address.doorNo}, ${BRAND_DETAILS.address.street}, ${BRAND_DETAILS.address.area}`,
        addressLocality: BRAND_DETAILS.address.city,
        addressRegion: BRAND_DETAILS.address.state,
        postalCode: BRAND_DETAILS.address.pincode,
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: String(BRAND_DETAILS.address.latitude),
        longitude: String(BRAND_DETAILS.address.longitude),
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
      priceRange: '₹₹',
      areaServed: [
        'Coimbatore',
        'Bangalore',
        'Chennai',
        'Cochin',
        'Kochi',
        'Tiruppur',
        'Pollachi',
        'Ooty',
        'Munnar',
        'Kodaikanal',
        'Madurai',
        'Rameswaram',
        'Thiruchendur',
        'Mysore',
        'Wayanad',
        'Coorg',
        'Tamil Nadu',
        'Kerala',
        'Karnataka',
        'Andhra Pradesh',
        'South India',
      ],
      knowsAbout: [
        'Tamil Nadu Tour Packages',
        'Kerala Tour Packages',
        'Karnataka Tour Packages',
        'Andhra Pradesh Tour Packages',
        'South India Tour Packages',
        'Bangalore to Coimbatore Cab',
        'Coimbatore to Bangalore Cab',
        'Chennai to Coimbatore Cab',
        'Coimbatore to Chennai Cab',
        'Cochin to Coimbatore Cab',
        'Coimbatore to Cochin Cab',
        'Coimbatore Airport Taxi',
        'Tempo Traveller Rental',
        'Force Urbania Rental',
        '55 Seater Tourist Bus Rental',
      ],
      foundingDate: '2007',
      ...data,
    };
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
    </Helmet>
  );
};
