import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'All' },
  { id: 'tshirts', label: 'T-shirts' },
  { id: 'shirts', label: 'Shirts' },
  { id: 'dresses', label: 'Dresses' },
  { id: 'jackets', label: 'Jackets' },
  { id: 'traditional', label: 'Traditional Wear' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Essential Crew Tee',
    price: 499,
    category: 'tshirts',
    color: '#DBEAFE',
    accent: '#3B82F6',
    emoji: '👕',
  },
  {
    id: 'p2',
    name: 'Oxford Button Shirt',
    price: 1299,
    category: 'shirts',
    color: '#E0F2FE',
    accent: '#0284C7',
    emoji: '👔',
  },
  {
    id: 'p3',
    name: 'Floral Summer Dress',
    price: 1799,
    category: 'dresses',
    color: '#FCE7F3',
    accent: '#DB2777',
    emoji: '👗',
  },
  {
    id: 'p4',
    name: 'Classic Denim Jacket',
    price: 2499,
    category: 'jackets',
    color: '#E2E8F0',
    accent: '#475569',
    emoji: '🧥',
  },
  {
    id: 'p5',
    name: 'Embroidered Kurta',
    price: 1999,
    category: 'traditional',
    color: '#FEF3C7',
    accent: '#D97706',
    emoji: '🥻',
  },
  {
    id: 'p6',
    name: 'Striped Casual Shirt',
    price: 1099,
    category: 'shirts',
    color: '#DCFCE7',
    accent: '#16A34A',
    emoji: '👔',
  },
];

export const formatPrice = (price: number): string => `₹${price}`;