// Shared config for the 3P Self-Audit lead page (3paudit.lewrage.com).
// Used by both the browser form and the server routes, so keep it free of secrets.

import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/min";

export const PDF_PATH = "/3p-audit/3p-self-audit.pdf";

export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/";

export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/afzaljazeel/30min";

export type Choice = { value: string; label: string };

export const OFFER_TYPES: Choice[] = [
  { value: "coaching", label: "Coaching or consulting" },
  { value: "digital", label: "Digital offer (course, community, template)" },
  { value: "service_product", label: "Service or product business (agency, F&B, software)" },
  { value: "other", label: "Other" },
];

export const REVENUE_BANDS: Choice[] = [
  { value: "under_5k", label: "$0 to $5k" },
  { value: "5k_10k", label: "$5k to $10k" },
  { value: "10k_25k", label: "$10k to $25k" },
  { value: "25k_50k", label: "$25k to $50k" },
  { value: "50k_100k", label: "$50k to $100k" },
  { value: "100k_plus", label: "$100k+" },
];

export const POSTING_STATUS: Choice[] = [
  { value: "consistent_no_clients", label: "Yes, consistently, but I'm not getting clients" },
  { value: "sometimes", label: "Sometimes" },
  { value: "planning", label: "Planning to start" },
  { value: "not_yet", label: "Not yet" },
];

const QUALIFIED_REVENUE = new Set(["5k_10k", "10k_25k", "25k_50k", "50k_100k", "100k_plus"]);

/** Qualified = makes $5k a month or more (any business type). Afzal gets an email for these. */
export function isQualified(_offerType?: string | null, revenueBand?: string | null) {
  return !!revenueBand && QUALIFIED_REVENUE.has(revenueBand);
}

/** What to do first with the PDF. */
export function startHint(): string {
  return "Start with the self-score on page 4. It takes about 10 minutes and shows you which P is costing you clients.";
}

/** Clean an Instagram handle typed as @name, name or a profile link. Returns "" if it isn't valid. */
export function cleanHandle(raw: string): string {
  const h = raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@+/, "")
    .replace(/[/?#].*$/, "");
  return /^[A-Za-z0-9._]{1,30}$/.test(h) ? h : "";
}

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export function isValidChoice(list: Choice[], value: unknown): value is string {
  return typeof value === "string" && list.some((c) => c.value === value);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * WhatsApp number: checked against the picked country's real number rules (length and prefixes).
 * Returns the number in international form (+447911123456), or "" if it isn't valid.
 */
export function cleanPhone(raw: string, country?: string) {
  try {
    const parsed = parsePhoneNumberFromString(raw.trim(), country as CountryCode | undefined);
    return parsed && parsed.isValid() ? parsed.number : "";
  } catch {
    return "";
  }
}
