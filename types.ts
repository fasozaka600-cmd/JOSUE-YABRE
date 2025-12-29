
export enum AppScreen {
  ONBOARDING,
  AUTH,
  HOME,
  DETAILS,
  CREATE,
  PROFILE
}

export type PropertyType = 'Maison' | 'Appartement' | 'Villa' | 'Terrain' | 'Bureau' | 'Boutique';
export type ListingType = 'Location' | 'Vente';

export interface PropertyListing {
  id: string;
  title: string;
  type: PropertyType;
  listingType: ListingType;
  price: number;
  currency: string;
  location: string;
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  description: string;
  images: string[];
  owner: {
    name: string;
    phone: string;
    whatsapp: string;
  };
  createdAt: string;
}

export interface User {
  firstName: string;
  lastName: string;
  phone: string;
}
