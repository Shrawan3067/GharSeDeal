// lib/mockData.js
// Re-exports all mock data for backward compatibility.
// For new code, import directly from the specific file to enable tree-shaking:
//   import { CATEGORIES } from './categories';
//   import { MOCK_LISTINGS } from './mockListings';
//   import { MOCK_USERS } from './mockUsers';

export { CATEGORIES, CITIES } from './categories';
export { MOCK_USERS, MOCK_LISTINGS, DASHBOARD_STATS, MOCK_CONVERSATIONS, MY_LISTINGS } from './mockListings';
