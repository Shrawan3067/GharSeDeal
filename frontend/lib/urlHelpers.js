// lib/urlHelpers.js — URL slug utilities for /{subcategory}/{city} routing
import { CATEGORIES } from "./categories";

/**
 * Convert a city name to a URL-safe slug.
 * "Madhyapur Thimi" → "madhyapur-thimi"
 */
export function slugifyCity(cityName) {
  if (!cityName) return "";
  return cityName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export const ALL_CITIES = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Chandigarh",
  "Amritsar",
  "Ludhiana",
  "Patiala",
  "Jalandhar",
  "Mohali",
  "Surat",
  "Vadodara",
  "Indore",
  "Bhopal",
  "Kanpur",
  "Varanasi",
  "Agra",
  "Patna",
  "Ranchi",
  "Bhubaneswar",
  "Visakhapatnam",
  "Kochi",
  "Thiruvananthapuram",
  "Coimbatore",
  "Madurai",
  "Nagpur",
  "Nashik",
  "Goa",
  "Shimla",
  "Dehradun",
  "Srinagar",
  "Guwahati",
  "Shillong",
  "Imphal",
  "Aizawl",
  "Gangtok",
  "Itanagar",
  "Raipur",
  "Jodhpur",
  "Udaipur",
];

/**
 * Convert a city slug back to the display name by matching against known cities.
 * Falls back to title-casing the slug if no match is found.
 */
export function deslugifyCity(slug) {
  if (!slug) return "";
  const match = ALL_CITIES.find((c) => slugifyCity(c) === slug);
  if (match) return match;
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/**
 * Find the parent category for a given subcategory ID.
 */
export function findCategoryForSubcategory(subcategoryId) {
  if (!subcategoryId) return null;
  return (
    CATEGORIES.find((cat) =>
      cat.subcategories?.some((sub) => sub.id === subcategoryId),
    ) || null
  );
}

/**
 * Check if a slug is a known category or subcategory.
 */
export function isKnownSlug(slug) {
  if (CATEGORIES.some((c) => c.id === slug)) return true;
  if (CATEGORIES.some((c) => c.subcategories?.some((s) => s.id === slug)))
    return true;
  return false;
}

/**
 * Check if a slug is a valid city slug.
 */
export function isValidCitySlug(slug) {
  if (!slug) return false;
  return ALL_CITIES.some((c) => slugifyCity(c) === slug.toLowerCase());
}

/**
 * Build a URL for a category or subcategory page.
 * New pattern: /{slug}/{city}
 *
 * If subcategoryId is given, it becomes the slug.
 * If only categoryId is given, categoryId is the slug.
 *
 *   buildCategoryUrl('automobiles')                  → /automobiles
 *   buildCategoryUrl('automobiles', null, 'Delhi')   → /automobiles/delhi
 *   buildCategoryUrl('automobiles', 'cars', 'Delhi') → /cars/delhi
 *   buildCategoryUrl('cars', null, 'Delhi')          → /cars/delhi
 */
export function buildCategoryUrl(
  categoryId,
  subcategoryId = null,
  cityName = null,
) {
  const slug = subcategoryId || categoryId;
  let url = `/${slug}`;
  if (cityName) {
    url += `/${slugifyCity(cityName)}`;
  }
  return url;
}
