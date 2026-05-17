// lib/utils/validation.js — shared validation helpers

/**
 * Validate Indian phone number (10 digits starting with 6, 7, 8, or 9).
 */
export function isValidIndianPhone(phone) {
  const cleaned = phone.replace(/[\s\-+]/g, "");
  // With country code: 91XXXXXXXXXX (12 digits)
  // Without: XXXXXXXXXX (10 digits)
  return /^(91)?[6789]\d{9}$/.test(cleaned);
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
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Validate min length.
 */
export function minLength(value, min) {
  return typeof value === "string" && value.trim().length >= min;
}
