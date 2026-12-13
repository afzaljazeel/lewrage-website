"use client";
// Anonymous funnel tracking for the 3P Self-Audit page.
// A random visit id lives in sessionStorage (this tab only). No cookies, no personal data.
import { UTM_KEYS } from "./config";

type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

function safeSession(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

export function visitId(): string {
  const s = safeSession();
  let id = s?.getItem("3p_visit") || "";
  if (!id) {
    id = (crypto.randomUUID?.() || Math.random().toString(36).slice(2)) as string;
    s?.setItem("3p_visit", id);
  }
  return id;
}

/** UTM tags from the first page load in this tab (kept if they click around). */
export function utm(): Utm {
  const s = safeSession();
  const stored = s?.getItem("3p_utm");
  if (stored) {
    try {
      return JSON.parse(stored) as Utm;
    } catch {}
  }
  const params = new URLSearchParams(window.location.search);
  const out: Utm = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) out[k] = v.slice(0, 200);
  }
  s?.setItem("3p_utm", JSON.stringify(out));
  return out;
}

export function track(event: string, step?: number) {
  try {
    const body = JSON.stringify({ event, step, visit_id: visitId(), ...utm() });
    const url = "/api/3p-audit/event";
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: "text/plain" }));
    } else {
      fetch(url, { method: "POST", body, keepalive: true }).catch(() => {});
    }
  } catch {}
}
