import { Property, Service, User } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Mwangi',
  email: 'alex@example.com',
  role: 'tenant', // Default starting role
  avatar: 'https://picsum.photos/200/200',
};

export const PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Sunny Side Apartments',
    address: '12 Kilimani Road, Nairobi',
    price: 45000,
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    image: 'https://picsum.photos/800/600?random=1',
    isAvailable: true,
    landlordId: 'l1',
    rating: 4.5,
  },
  {
    id: 'p2',
    title: 'Green Leaf Villa',
    address: 'Westlands, Nairobi',
    price: 85000,
    type: 'House',
    bedrooms: 4,
    bathrooms: 3,
    image: 'https://picsum.photos/800/600?random=2',
    isAvailable: true,
    landlordId: 'l1',
    rating: 4.8,
  },
  {
    id: 'p3',
    title: 'Urban Studio',
    address: 'Roysambu, Thika Road',
    price: 18000,
    type: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    image: 'https://picsum.photos/800/600?random=3',
    isAvailable: false,
    landlordId: 'l2',
    rating: 4.2,
  },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Spotless Cleaning Co.',
    category: 'Cleaning',
    providerName: 'Jane Doe Services',
    priceStart: 2500,
    rating: 4.9,
    image: 'https://picsum.photos/400/300?random=4',
  },
  {
    id: 's2',
    name: 'Quick Movers',
    category: 'Moving',
    providerName: 'MoveIt Ltd',
    priceStart: 15000,
    rating: 4.6,
    image: 'https://picsum.photos/400/300?random=5',
  },
  {
    id: 's3',
    name: 'City Plumbers',
    category: 'Plumbing',
    providerName: 'Mario Bros',
    priceStart: 1000,
    rating: 4.3,
    image: 'https://picsum.photos/400/300?random=6',
  },
];

export const CHART_DATA = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 },
];