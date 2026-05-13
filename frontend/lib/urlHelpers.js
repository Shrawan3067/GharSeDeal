// lib/urlHelpers.js — URL slug utilities for /{subcategory}/{city} routing
import { CATEGORIES } from './categories';

/**
 * Convert a city name to a URL-safe slug.
 * "Madhyapur Thimi" → "madhyapur-thimi"
 */
export function slugifyCity(cityName) {
  if (!cityName) return '';
  return cityName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Convert a city slug back to the display name by matching against known cities.
 * Falls back to title-casing the slug if no match is found.
 */
export function deslugifyCity(slug) {
  if (!slug) return '';
  const ALL_CITIES = [
    'Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar',
    'Birgunj', 'Dharan', 'Butwal', 'Hetauda', 'Bharatpur',
    'Nepalgunj', 'Dhangadhi', 'Janakpur', 'Tulsipur', 'Ghorahi',
    'Itahari', 'Damak', 'Bhimdatta', 'Madhyapur Thimi', 'Kirtipur',
    'Siddharthanagar', 'Patan', 'Bhadrapur', 'Tansen', 'Rajbiraj',
    'Lahan', 'Gaur', 'Siraha',
  ];
  const match = ALL_CITIES.find((c) => slugifyCity(c) === slug);
  if (match) return match;
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * Find the parent category for a given subcategory ID.
 */
export function findCategoryForSubcategory(subcategoryId) {
  if (!subcategoryId) return null;
  return CATEGORIES.find((cat) =>
    cat.subcategories?.some((sub) => sub.id === subcategoryId),
  ) || null;
}

/**
 * Check if a slug is a known category or subcategory.
 */
export function isKnownSlug(slug) {
  if (CATEGORIES.some((c) => c.id === slug)) return true;
  if (CATEGORIES.some((c) => c.subcategories?.some((s) => s.id === slug))) return true;
  return false;
}

/**
 * Build a URL for a category or subcategory page.
 * New pattern: /{slug}/{city}
 *
 * If subcategoryId is given, it becomes the slug.
 * If only categoryId is given, categoryId is the slug.
 *
 *   buildCategoryUrl('automobiles')                      → /automobiles
 *   buildCategoryUrl('automobiles', null, 'Kathmandu')   → /automobiles/kathmandu
 *   buildCategoryUrl('automobiles', 'cars', 'Kathmandu') → /cars/kathmandu
 *   buildCategoryUrl('cars', null, 'Kathmandu')          → /cars/kathmandu
 */
export function buildCategoryUrl(categoryId, subcategoryId = null, cityName = null) {
  const slug = subcategoryId || categoryId;
  let url = `/${slug}`;
  if (cityName) {
    url += `/${slugifyCity(cityName)}`;
  }
  return url;
}
