export const BRAND_DETAILS = {
  name: 'Srii Lakshmi Cab',
  shortName: 'SLC',
  tagline: 'Your Journey, Our Commitment.',
  establishedYear: 2007,
  experienceYears: '18+',
  businessHours: '24 × 7 Available',
  primaryLocation: 'Coimbatore, Tamil Nadu',
  
  phones: [
    { display: '+91 81482 51567', raw: '8148251567', primary: true },
    { display: '+91 94439 14314', raw: '9443914314', primary: false },
    { display: '+91 80127 81549', raw: '8012781549', primary: false },
  ],
  
  email: 'cabsriilakshmi@gmail.com',
  
  address: {
    doorNo: '5/12 A',
    street: '5th Street East',
    area: 'Nanjappa Nagar, Singanallur',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641005',
    full: '5/12 A, 5th Street East, Nanjappa Nagar, Singanallur, Coimbatore - 641005, Tamil Nadu',
    latitude: 10.9968832,
    longitude: 77.0184343,
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=10.9968832,77.0184343'
  },
  
  whatsapp: {
    number: '8148251567',
    defaultMessage: 'Hello Srii Lakshmi Cab, I would like to enquire about a travel plan from Coimbatore.'
  },

  socials: {
    instagram: 'https://instagram.com/sriilakshmicab',
    facebook: 'https://facebook.com/sriilakshmicab',
    googleProfile: 'https://share.google/6AV2U09v4m75FGK3u',
  },

  siteUrl: import.meta.env.VITE_SITE_URL || 'https://sriilakshmicab.vercel.app',

  logos: {
    light: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318093/slc_logo_lighttheme_ubbced.jpg',
    dark: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318091/slc_logo_darktheme_jmv1ir.jpg',
  },
};
