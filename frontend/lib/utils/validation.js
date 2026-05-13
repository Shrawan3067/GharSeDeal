// lib/utils/validation.js — shared validation helpers

/**
 * Validate Nepal phone number (98XXXXXXXX or 97XXXXXXXX).
 */
export function isValidNepalPhone(phone) {
  const cleaned = phone.replace(/[\s\-+]/g, '');
  // With country code: 977XXXXXXXXXX (13 digits)
  // Without: 98XXXXXXXX or 97XXXXXXXX (10 digits)
  return /^(977)?(9[78]\d{8})$/.test(cleaned);
}

/**
 * Validate email address.
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate price is a positive number.
 */
export function isValidPrice(price) {
  const num = Number(price);
  return !isNaN(num) && num > 0;
}

/**
 * Validate required string field.
 */
export function isRequired(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Validate min length.
 */
export function minLength(value, min) {
  return typeof value === 'string' && value.trim().length >= min;
}
