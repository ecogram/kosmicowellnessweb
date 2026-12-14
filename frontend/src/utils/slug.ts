/**
 * Normalizes a product slug by trimming whitespace and stripping trailing/invalid punctuation
 * (e.g. malformed database slugs like `sweet-monk-monk-fruit-sweetener-250gm",`).
 */
export function normalizeProductSlug(rawSlug?: string | null): string {
  return String(rawSlug || '')
    .trim()
    .replace(/[",<>:|?*\\/\s]+$/g, '')
    .replace(/[<>:"|?*\\]/g, '');
}
