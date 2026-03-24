/**
 * ID and slug generation utilities.
 */

import { v4 as uuidv4 } from 'uuid';
import slugify from 'slugify';
import crypto from 'crypto';

/** Generates a new UUID v4 */
export function generateId(): string {
  return uuidv4();
}

/**
 * Generates a URL-safe slug from a string.
 * @param text - The text to slugify
 * @returns A URL-safe slug
 */
export function generateSlug(text: string): string {
  return slugify(text, {
    lower: true,
    strict: true,
    trim: true,
  });
}

/**
 * Generates a unique order number.
 * Format: ORD-{YYYYMMDD}-{random6}
 */
export function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `ORD-${dateStr}-${random}`;
}

/**
 * Generates a cryptographically secure verification token.
 * @param length - The byte length of the token (default: 32)
 */
export function generateVerificationToken(length = 32): string {
  return crypto.randomBytes(length).toString('hex');
}
