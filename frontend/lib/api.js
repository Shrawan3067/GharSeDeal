import axios from 'axios';
import { CATEGORIES } from './categories';

// Base URL for API requests - uses environment variable or defaults to local backend
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';
const API_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, '');

// Convert backend-relative media paths (/uploads/...) to absolute URLs
export function absMediaUrl(url) {
  if (!url) return url;
  if (url.startsWith('/')) return `${API_ORIGIN}${url}`;
  return url;
}

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('gharsedeal_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// City centroids for geo-radius filtering (km-based $near queries)
export const CITY_GEO = {
  'Jalandhar': { lat: 31.3260, lng: 75.5762, state: 'Punjab' },
  'Ludhiana': { lat: 30.9010, lng: 75.8573, state: 'Punjab' },
  'Bengaluru': { lat: 12.9716, lng: 77.5946, state: 'Karnataka' },
  'Amritsar': { lat: 31.6340, lng: 74.8723, state: 'Punjab' },
  'Delhi': { lat: 28.7041, lng: 77.1025, state: 'Delhi' },
  'Mumbai': { lat: 19.0760, lng: 72.8777, state: 'Maharashtra' },
  'Chennai': { lat: 13.0827, lng: 80.2707, state: 'Tamil Nadu' },
  'Kolkata': { lat: 22.5726, lng: 88.3639, state: 'West Bengal' },
  'Hyderabad': { lat: 17.3850, lng: 78.4867, state: 'Telangana' },
  'Pune': { lat: 18.5204, lng: 73.8567, state: 'Maharashtra' },
  'Ahmedabad': { lat: 23.0225, lng: 72.5714, state: 'Gujarat' },
  'Jaipur': { lat: 26.9124, lng: 75.7873, state: 'Rajasthan' },
  'Surat': { lat: 21.1702, lng: 72.8311, state: 'Gujarat' },
  'Lucknow': { lat: 26.8467, lng: 80.9462, state: 'Uttar Pradesh' },
  'Chandigarh': { lat: 30.7333, lng: 76.7794, state: 'Chandigarh' },
  'Indore': { lat: 22.7196, lng: 75.8577, state: 'Madhya Pradesh' },
  'Nagpur': { lat: 21.1458, lng: 79.0882, state: 'Maharashtra' },
};

export function getCityGeo(city) {
  return CITY_GEO[city] || null;
}

function timeAgo(dateStr) {
  if (!dateStr) return '';
  const then = new Date(dateStr).getTime();
  const diff = Date.now() - then;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} minute${mins > 1 ? 's' : ''} ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
  return `${Math.floor(months / 12)} year${Math.floor(months / 12) > 1 ? 's' : ''} ago`;
}

// Backend Listing doc -> UI listing shape expected by components
export function normalizeListing(l) {
  if (!l) return null;
  const seller = l.seller && typeof l.seller === 'object' ? l.seller : null;
  const sellerId = seller?._id || l.seller;
  const sellerName = seller
    ? `${seller.firstName || ''} ${seller.lastName || ''}`.trim() || seller.username || 'Seller'
    : 'Seller';
  const coords = l.location?.coordinates || [];
  const memberSince = seller?.createdAt
    ? new Date(seller.createdAt).getFullYear().toString()
    : '';
  const attrs = Array.isArray(l.attributes)
    ? l.attributes
    : (l.attributes?.items || []);
  const attr = (key) => {
    const found = attrs.find((a) => a?.key === key || a?.name === key);
    return found?.value;
  };

  return {
    id: l._id,
    title: l.title,
    description: l.description || '',
    price: l.price,
    currency: l.currency || 'INR',
    priceType: attr('priceType') || 'fixed',
    negotiable: !!l.negotiable,
    city: l.location?.city || '',
    state: l.location?.state || '',
    category: l.category?.slug || l.category || '',
    categoryName: l.category?.name || '',
    subcategory: l.subcategory?.slug || l.subcategory || '',
    subcategorySlug: l.subcategory?.slug || '',
    condition: l.condition || 'used',
    featured: !!l.featured,
    boosted: !!l.premium,
    premium: !!l.premium,
    status: l.status,
    views: l.stats?.views || 0,
    contacts: l.stats?.messages || 0,
    favorites: l.stats?.favorites || 0,
    images: (l.images || [])
      .map((img) => absMediaUrl(typeof img === 'string' ? img : img.url))
      .filter(Boolean),
    tags: l.tags || [],
    brand: l.brand || '',
    model: l.model || '',
    year: l.year || null,
    seller: sellerId
      ? {
          id: sellerId,
          name: sellerName,
          username: seller?.username || '',
          phone: seller?.phone || '',
          verified: (seller?.badges || []).some((b) => b.type === 'verified'),
          avatar: seller?.avatar || '',
          rating: seller?.stats?.rating || 0,
          reviews: seller?.stats?.reviewCount || 0,
          memberSince,
          responseRate: seller?.stats?.responseRate || 0,
          responseTime: seller?.stats?.responseTime || '',
        }
      : null,
    postedAt: timeAgo(l.createdAt),
    postedAtRaw: l.createdAt,
    createdAt: l.createdAt,
    location: {
      lat: coords[1] ?? null,
      lng: coords[0] ?? null,
      area: l.location?.address || '',
    },
  };
}

function normalizeListingsPayload(data) {
  if (Array.isArray(data)) {
    return { data: data.map(normalizeListing).filter(Boolean) };
  }
  const listings = data?.listings || data?.results || data?.data || [];
  return {
    data: listings.map(normalizeListing).filter(Boolean),
    total: data?.pagination?.total ?? listings.length,
    page: data?.pagination?.current,
    hasMore: data?.pagination?.hasNext,
    pagination: data?.pagination,
  };
}

// Build query params, dropping empty values
function cleanParams(params = {}) {
  const out = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    if (k === 'radius' || k === 'lat' || k === 'lng') continue; // geo handled below
    out[k] = v;
  }
  return out;
}

// Add geo params when a known city + distance is provided
function withGeo(params) {
  const geo = params.city ? getCityGeo(params.city) : null;
  if (geo && params.radius) {
    return { ...params, lat: geo.lat, lng: geo.lng, radius: params.radius };
  }
  return params;
}

// API methods
export const apiMethods = {
  // Auth
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),

  // Listings (browse/search)
  getListings: async (params = {}) => {
    const { data } = await api.get('/listings', { params: cleanParams(withGeo(params)) });
    return normalizeListingsPayload(data.data);
  },
  getListing: async (id) => {
    const { data } = await api.get(`/listings/${id}`);
    return normalizeListing(data.data);
  },
  getFeaturedListings: async (params = {}) => {
    const { data } = await api.get('/listings/featured', { params: cleanParams(params) });
    return { data: (data.data || []).map(normalizeListing).filter(Boolean) };
  },
  getTrendingListings: async (params = {}) => {
    const { data } = await api.get('/listings/trending', { params: cleanParams(params) });
    return { data: (data.data || []).map(normalizeListing).filter(Boolean) };
  },
  getNearbyListings: async (params = {}) => {
    const geo = params.city ? getCityGeo(params.city) : null;
    const query = { ...cleanParams(params), lat: geo?.lat, lng: geo?.lng };
    const { data } = await api.get('/listings/nearby', { params: query });
    return { data: (data.data || []).map(normalizeListing).filter(Boolean) };
  },
  searchListings: async (params = {}) => {
    const { data } = await api.get('/search', { params: cleanParams(withGeo(params)) });
    return normalizeListingsPayload(data.data);
  },

  // Listing mutations (auth required)
  createListing: (listingData) => api.post('/listings', listingData),
  updateListing: (id, listingData) => api.put(`/listings/${id}`, listingData),
  deleteListing: (id) => api.delete(`/listings/${id}`),
  getMyListings: async (params = {}) => {
    const { data } = await api.get('/listings/mine', { params: cleanParams(params) });
    return normalizeListingsPayload(data.data);
  },

  // Users / sellers
  getUserProfile: async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data.data;
  },
  getUserListings: async (id, params = {}) => {
    const { data } = await api.get(`/users/${id}/listings`, { params: cleanParams(params) });
    return normalizeListingsPayload(data.data);
  },

  // Chat
  getChats: async (params = {}) => {
    const { data } = await api.get('/chat', { params: cleanParams(params) });
    return data.data;
  },
  startChat: (userId) => api.post('/chat', { userId }),
  getChatMessages: async (chatId, params = {}) => {
    const { data } = await api.get(`/chat/${chatId}/messages`, { params: cleanParams(params) });
    return data.data;
  },
  sendChatMessage: (chatId, content) =>
    api.post(`/chat/${chatId}/message`, { content, type: 'text' }),
  markChatRead: (chatId) => api.put(`/chat/${chatId}/read`),

  // Notifications
  getNotifications: async () => {
    const { data } = await api.get('/notifications');
    return data.data;
  },
  markNotificationRead: (id) => api.put(`/notifications/${id}/read`),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),

  // Uploads
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Keep the mockAPI name exported for backwards compatibility during migration.
// It now proxies to the real backend API.
export const mockAPI = {
  // Auth methods
  login: apiMethods.login,
  register: apiMethods.register,
  logout: apiMethods.logout,
  getProfile: apiMethods.getProfile,
  updateProfile: apiMethods.updateProfile,

  // Listings
  getListings: apiMethods.getListings,
  getListing: apiMethods.getListing,
  getFeaturedListings: apiMethods.getFeaturedListings,
  getTrendingListings: apiMethods.getTrendingListings,
  getNearbyListings: apiMethods.getNearbyListings,
  searchListings: apiMethods.searchListings,
  createListing: apiMethods.createListing,
  updateListing: apiMethods.updateListing,
  deleteListing: apiMethods.deleteListing,

  // Users
  getUserProfile: apiMethods.getUserProfile,
  getUserListings: apiMethods.getUserListings,

  // Chat
  getChats: apiMethods.getChats,
  startChat: apiMethods.startChat,
  getChatMessages: apiMethods.getChatMessages,
  sendChatMessage: apiMethods.sendChatMessage,
  markChatRead: apiMethods.markChatRead,

  // Notifications
  getNotifications: apiMethods.getNotifications,
  markNotificationRead: apiMethods.markNotificationRead,

  // Uploads
  uploadImage: apiMethods.uploadImage,

  // Categories (static)
  getCategories: async () => ({ data: CATEGORIES }),
};

export { api };
export default api;
