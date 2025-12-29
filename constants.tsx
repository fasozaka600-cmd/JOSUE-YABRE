
import { PropertyListing } from './types';

export const MOCK_PROPERTIES: PropertyListing[] = [
  {
    id: '1',
    title: 'Villa Duplex Ouaga 2000',
    type: 'Villa',
    listingType: 'Location',
    price: 650000,
    currency: 'FCFA',
    location: 'Ouagadougou',
    neighborhood: 'Ouaga 2000',
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
    description: 'Somptueuse villa duplex située dans le quartier le plus prisé. Piscine privée, grand jardin et sécurité 24h/24. Idéal pour expatriés.',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'],
    owner: { name: 'Faso Immo', phone: '+22670000000', whatsapp: '22670000000' },
    createdAt: '2023-11-01'
  },
  {
    id: '2',
    title: 'Appartement F3 Somgandé',
    type: 'Appartement',
    listingType: 'Location',
    price: 125000,
    currency: 'FCFA',
    location: 'Ouagadougou',
    neighborhood: 'Somgandé',
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    description: 'Appartement moderne au 1er étage d\'un nouvel immeuble. Cuisine équipée et balcon donnant sur la rue principale.',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'],
    owner: { name: 'Moussa Traoré', phone: '+22671111111', whatsapp: '22671111111' },
    createdAt: '2023-11-02'
  },
  {
    id: '3',
    title: 'Terrain Pan Coupé 400m²',
    type: 'Terrain',
    listingType: 'Vente',
    price: 15000000,
    currency: 'FCFA',
    location: 'Ouagadougou',
    neighborhood: 'Karpala',
    bedrooms: 0,
    bathrooms: 0,
    area: 400,
    description: 'Très beau terrain en zone lotie. Accès facile, eau et électricité à proximité immédiate.',
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'],
    owner: { name: 'Agence Zaka', phone: '+22672222222', whatsapp: '22672222222' },
    createdAt: '2023-11-03'
  }
];
