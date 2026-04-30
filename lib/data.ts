import { Business } from '@/types/business';

export const categories = ['Restaurant', 'Hospital', 'Travel', 'Electronics', 'Education', 'Fitness'];

export const businesses: Business[] = [
  {
    id: '1',
    name: 'Blue Ocean Restaurant',
    category: 'Restaurant',
    phone: '+1 555-0101',
    location: 'New York',
    description: 'Fine dining with fresh seafood and family-friendly ambience.'
  },
  {
    id: '2',
    name: 'City Care Hospital',
    category: 'Hospital',
    phone: '+1 555-0202',
    location: 'Chicago',
    description: '24/7 emergency care with top-rated specialist departments.'
  },
  {
    id: '3',
    name: 'Skyline Travels',
    category: 'Travel',
    phone: '+1 555-0303',
    location: 'San Francisco',
    description: 'Domestic and international holiday packages at great prices.'
  }
];
