// lib/utils/formatPrice.js — shared price formatter used across components

/**
 * Format a price value with optional suffix based on price type.
 * @param {number} price
 * @param {string} [type] — 'per month' | 'per visit' | 'per day' | 'per service' | 'negotiable' | 'fixed'
 * @returns {string}
 */
export function formatPrice(price, type) {
  if (price == null || isNaN(price)) return 'Price on request';

  const formatted =
    price >= 100000
      ? `₹ ${(price / 100000).toFixed(1)}L`
      : price >= 1000
      ? `₹ ${(price / 1000).toFixed(0)}K`
      : `₹ ${price.toLocaleString()}`;

  const suffixMap = {
    'per month': '/mo',
    'per visit': '/visit',
    'per day': '/day',
    'per service': '/svc',
  };

  const suffix = suffixMap[type] || '';
  return `${formatted}${suffix}`;
}

/**
 * Full format without abbreviation (for detail pages).
 */
export function formatPriceFull(price, type) {
  if (price == null || isNaN(price)) return 'Price on request';

  const formatted =
    price >= 100000
      ? `₹ ${(price / 100000).toFixed(1)}L`
      : `₹ ${price.toLocaleString()}`;

  const suffixMap = {
    'per month': '/month',
    'per visit': '/visit',
    'per day': '/day',
    'per service': '/service',
  };

  const suffix = suffixMap[type] || '';
  return `${formatted}${suffix}`;
}
