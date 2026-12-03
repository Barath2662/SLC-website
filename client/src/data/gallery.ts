export interface GalleryItem {
  id: string;
  title: string;
  category: 'Fleet' | 'Customer Trips' | 'Destinations' | 'Wedding Travel' | 'Corporate Travel';
  imageUrl: string;
  caption: string;
  aspectRatio?: 'tall' | 'wide' | 'square';
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Force Urbania Executive Transport',
    category: 'Fleet',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318476/urbania_y7dch0.webp',
    caption: 'Executive class Force Urbania fleet for VIP corporate delegates & wedding parties.',
    aspectRatio: 'wide'
  },
  {
    id: 'g2',
    title: 'Ooty Tea Garden Curves',
    category: 'Destinations',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796319511/ooty_ele75a.webp',
    caption: 'Scenic Nilgiri tea estate roads during a family holiday trip to Ooty.',
    aspectRatio: 'tall'
  },
  {
    id: 'g3',
    title: 'Executive Sedan Airport Pickup',
    category: 'Fleet',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318209/sedan_mbjc5w.webp',
    caption: 'Clean executive Dzire sedan ready at Coimbatore International Airport terminal.',
    aspectRatio: 'square'
  },
  {
    id: 'g4',
    title: 'Isha Foundation 112ft Adiyogi',
    category: 'Destinations',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796319445/coimbatore_emabny.webp',
    caption: 'Evening Adiyogi Shiva Statue trip at the Velliangiri foothills.',
    aspectRatio: 'wide'
  },
  {
    id: 'g5',
    title: 'SUV Hill Expedition to Valparai',
    category: 'Customer Trips',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318270/suv_nx367f.webp',
    caption: 'Comfortable Innova SUV navigating the 40 hairpin bends of Valparai.',
    aspectRatio: 'tall'
  },
  {
    id: 'g6',
    title: 'Wedding Guest Luxury Shuttles',
    category: 'Wedding Travel',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    caption: 'Coordinated guest transportation fleet for a grand wedding in Singanallur.',
    aspectRatio: 'square'
  },
  {
    id: 'g7',
    title: 'Tempo Traveller Group Outing',
    category: 'Fleet',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318410/Tempo_Traveller_hbhe0a.webp',
    caption: '13/17-Seater pushback AC Tempo Traveller ready for an outstation tour.',
    aspectRatio: 'wide'
  },
  {
    id: 'g8',
    title: 'Munnar Misty Tea Hills',
    category: 'Destinations',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796319740/munnar_xpw7rs.webp',
    caption: '3-Day family holiday drive from Coimbatore to Munnar, Kerala.',
    aspectRatio: 'tall'
  },
  {
    id: 'g9',
    title: 'Corporate Delegation Movement',
    category: 'Corporate Travel',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    caption: 'Punctual corporate delegates travel for textile and IT summits.',
    aspectRatio: 'square'
  },
  {
    id: 'g10',
    title: 'Palani Murugan Temple Trip',
    category: 'Customer Trips',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796320171/palani_j6yeej.webp',
    caption: 'Spiritual pilgrimage family trip from Coimbatore to Palani.',
    aspectRatio: 'wide'
  },
  {
    id: 'g11',
    title: 'Tourist Bus Excursion',
    category: 'Fleet',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318780/bus_ffwvvk.webp',
    caption: '55-Seater air-suspension luxury tourist bus for college industrial visits and tours.',
    aspectRatio: 'tall'
  },
  {
    id: 'g12',
    title: 'Kodaikanal Star Lake Vista',
    category: 'Destinations',
    imageUrl: 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796319880/kodaikanal_cah0nx.webp',
    caption: 'Weekend outstation trip to Kodaikanal Kodai Lake viewpoint.',
    aspectRatio: 'wide'
  }
];
