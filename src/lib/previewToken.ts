import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * The short-lived token that lets the admin panel open this site in Draft Mode.
 *
 * The panel never holds the shared secret - a secret in a browser bundle is a secret no longer. Instead the API
 * signs "this admin may preview until <time>" with the secret both services share, and this file checks the
 * signature here. A token that leaks is worth nothing a quarter of an hour later, and it unlocks only the
 * unpublished marketing text.
 *
 * Shape: "<expiry in seconds>.<base64url hmac-sha256 of that number>".
 */
const sign = (expiry: string, secret: string) =>
  createHmac("sha256", secret).update(expiry).digest("base64url");

export function verifyPreviewToken(token: string | null, secret: string): boolean {
  if (!token) return false;
  const [expiry, signature] = token.split(".");
  if (!expiry || !signature || !/^\d+$/.test(expiry)) return false;
  if (Number(expiry) * 1000 < Date.now()) return false;

  const expected = Buffer.from(sign(expiry, secret));
  const given = Buffer.from(signature);
  // Compare in constant time, and only when the lengths already match: timingSafeEqual throws otherwise
  return expected.length === given.length && timingSafeEqual(expected, given);
}
