// lib/constants.js

export const APP_NAME = 'GharSeDeal';
export const APP_TAGLINE = "India's #1 Service & Local Marketplace";
export const APP_URL = 'https://gharsedeal.com';

export const PRICE_TYPES = ['fixed', 'negotiable', 'per visit', 'per month', 'per day', 'per service'];

export const LISTING_STATUSES = {
  active: { label: 'Active', color: 'green' },
  inactive: { label: 'Inactive', color: 'gray' },
  pending: { label: 'Pending Review', color: 'yellow' },
  boosted: { label: 'Boosted', color: 'orange' },
};

export const BOOST_PLANS = [
  { id: 'basic',  "name": "gharsedeal-frontend", price: 299, duration: '3 days', highlights: 100, badge: 'Featured' },
  { id: 'pro', name: 'Pro Boost', price: 599, duration: '7 days', highlights: 300, badge: 'Top Listed', popular: true },
  { id: 'premium', name: 'Premium Boost', price: 999, duration: '15 days', highlights: 700, badge: 'Premium', extra: 'WhatsApp Priority' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export const NAV_LINKS = [
  { label: 'Buy & Sell', href: '/apparels-accessories' },
  { label: 'Services', href: '/services' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Real Estate', href: '/real-estate' },
  { label: 'Vehicles', href: '/automobiles' },
];
