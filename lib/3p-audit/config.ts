// Shared config for the 3P Self-Audit lead page (3paudit.lewrage.com).
// Used by both the browser form and the server routes, so keep it free of secrets.

export const PDF_PATH = "/3p-audit/3p-self-audit.pdf";

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/";

export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/afzaljazeel/30min";

export type Choice = { value: string; label: string };

export const OFFER_TYPES: Choice[] = [
  { value: "service", label: "Service (agency, coaching, consulting)" },
  { value: "digital", label: "Digital product" },
  { value: "both", label: "Both" },
  { value: "not_yet", label: "Not yet" },
];

export const REVENUE_BANDS: Choice[] = [
  { value: "under_5k", label: "Under $5k" },
  { value: "5k_20k", label: "$5k to $20k" },
  { value: "20k_50k", label: "$20k to $50k" },
  { value: "50k_100k", label: "$50k to $100k" },
  { value: "100k_plus", label: "$100k+" },
];

export const POSTING_STATUS: Choice[] = [
  { value: "consistent", label: "Yes, consistently" },
  { value: "sometimes", label: "Sometimes" },
  { value: "planning", label: "Planning to start" },
  { value: "not_yet", label: "Not yet" },
];

export const WEAKEST_P: Choice[] = [
  { value: "person", label: "Person" },
  { value: "proof", label: "Proof" },
  { value: "promise", label: "Promise" },
  { value: "not_sure", label: "Not sure yet" },
];

const QUALIFIED_REVENUE = new Set(["20k_50k", "50k_100k", "100k_plus"]);

/** Qualified = has an offer AND makes $20k a month or more. */
export function isQualified(offerType?: string | null, revenueBand?: string | null) {
  return !!offerType && offerType !== "not_yet" && !!revenueBand && QUALIFIED_REVENUE.has(revenueBand);
}

/** Where to start in the PDF, based on the P they think is weakest. */
export function startHint(weakestP?: string | null): string {
  switch (weakestP) {
    case "person":
      return "You said Person feels weakest. Start with page 3, then do the self-score on page 6.";
    case "proof":
      return "You said Proof feels weakest. Start with page 4, then do the self-score on page 6.";
    case "promise":
      return "You said Promise feels weakest. Start with page 5, then do the self-score on page 6.";
    default:
      return "Start with the self-score on page 6. It takes about 10 minutes and shows you which P to fix first.";
  }
}

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export function isValidChoice(list: Choice[], value: unknown): value is string {
  return typeof value === "string" && list.some((c) => c.value === value);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
