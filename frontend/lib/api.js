// lib/api.js
import axios from 'axios';
import { MOCK_LISTINGS, MOCK_USERS } from './mockListings';
import { CATEGORIES } from './categories';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://api.gharsedeal.com/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor - attach auth token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('gharsedeal_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      if (typeof window !== 'undefined') localStorage.removeItem('gharsedeal_token');
    }
    return Promise.reject(err);
  }
);

// Mock API functions (replace with real API calls when backend is ready)
const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

export const mockAPI = {
  async getListings({ category, city, search, page = 1 } = {}) {
    await delay();
    let results = [...MOCK_LISTINGS];
    if (category && category !== 'all') results = results.filter((l) => l.category === category || l.subcategory === category);
    if (city) results = results.filter((l) => l.city.toLowerCase() === city.toLowerCase());
    if (search) results = results.filter((l) => l.title.toLowerCase().includes(search.toLowerCase()));
    return { data: results, total: results.length, page, hasMore: false };
  },

  async getListing(id) {
    await delay(300);
    const listing = MOCK_LISTINGS.find((l) => l.id === id);
    if (!listing) throw new Error('Listing not found');
    return listing;
  },

  async getFeaturedListings() {
    await delay(200);
    return MOCK_LISTINGS.filter((l) => l.featured);
  },

  async getCategories() {
    await delay(100);
    return CATEGORIES;
  },

  async createListing(data) {
    await delay(800);
    return { id: Date.now().toString(), ...data, postedAt: 'Just now', views: 0, contacts: 0 };
  },

  async login(email, password) {
    await delay(600);
    if (email && password) {
      return { token: 'mock_token_xyz', user: MOCK_USERS[0] };
    }
    throw new Error('Invalid credentials');
  },

  async signup(data) {
    await delay(800);
    return { token: 'mock_token_xyz', user: { ...MOCK_USERS[0], ...data, id: Date.now().toString() } };
  },
};

export default api;
