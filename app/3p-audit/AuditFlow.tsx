"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./audit.module.css";
import {
  BOOKING_URL,
  EMAIL_RE,
  INSTAGRAM_URL,
  OFFER_TYPES,
  PDF_PATH,
  POSTING_STATUS,
  REVENUE_BANDS,
  isQualified,
  cleanHandle,
  cleanPhone,
  startHint,
  type Choice,
} from "@/lib/3p-audit/config";
import { track, utm, visitId } from "@/lib/3p-audit/track";
import { countries, examplePlaceholder, guessCountry } from "@/lib/3p-audit/phone";
import type { CountryCode } from "libphonenumber-js/min";

type Answers = {
  first_name: string;
  email: string;
  newsletter_opt_in: boolean;
  offer_type: string;
  revenue_band: string;
  posting_status: string;
  instagram: string;
  phone: string;
  phone_country: string;
};

const EMPTY: Answers = {
  first_name: "",
  email: "",
  newsletter_opt_in: false,
  offer_type: "",
  revenue_band: "",
  posting_status: "",
  instagram: "",
  phone: "",
  phone_country: "",
};

type ChoiceStep = {
  kind: "choice";
  key: "offer_type" | "revenue_band" | "posting_status";
  question: string;
  choices: Choice[];
  optional: boolean;
};
type Step = { kind: "name" } | { kind: "email" } | { kind: "phone" } | { kind: "instagram" } | ChoiceStep;

// Order agreed with Afzal: name, email, offer (required), then WhatsApp number, revenue, posting and Instagram handle (optional).
const STEPS: Step[] = [
  { kind: "name" },
  { kind: "email" },
  {
    kind: "choice",
    key: "offer_type",
    question: "What kind of business are you building your brand for?",
    choices: OFFER_TYPES,
    optional: false,
  },
  { kind: "phone" },
  {
    kind: "choice",
    key: "revenue_band",
    question: "What's your monthly revenue right now?",
    choices: REVENUE_BANDS,
    optional: true,
  },
  {
    kind: "choice",
    key: "posting_status",
    question: "Are you posting content and building your personal brand?",
    choices: POSTING_STATUS,
    optional: true,
  },
  { kind: "instagram" },
];
const TOTAL = STEPS.length;
const STORE_KEY = "3p_answers";

export default function AuditFlow() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ qualified: boolean } | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const startedAt = useRef(0);
  const lead = useRef<Promise<{ id: string | null; token: string | null }> | null>(null);
  const leadIds = useRef<{ id: string | null; token: string | null }>({ id: null, token: null });
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Restore answers after a refresh, and log the page view.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setAnswers({ ...EMPTY, ...parsed.answers });
        setStep(Math.min(parsed.step ?? 0, TOTAL - 1));
        leadIds.current = parsed.lead ?? { id: null, token: null };
        if (leadIds.current.id) lead.current = Promise.resolve(leadIds.current);
      }
    } catch {}
    utm();
    track("page_view");
  }, []);

  useEffect(() => {
    if (done) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ answers, step, lead: leadIds.current }));
    } catch {}
  }, [answers, step, done]);

  // Pre-pick the country code from the browser language; they can change it.
  useEffect(() => {
    setAnswers((a) => (a.phone_country ? a : { ...a, phone_country: guessCountry() }));
  }, []);

  const openFlow = useCallback(() => {
    if (!startedAt.current) startedAt.current = Date.now();
    setOpen(true);
    track("form_open");
  }, []);

  useEffect(() => {
    window.addEventListener("open-3p-audit", openFlow);
    return () => window.removeEventListener("open-3p-audit", openFlow);
  }, [openFlow]);

  // Lock page scroll and close on Escape while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Focus the text box on the name and email steps.
  useEffect(() => {
    if (open && !done && STEPS[step].kind !== "choice") {
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
    dialogRef.current?.focus();
  }, [open, step, done]);

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => setAnswers((a) => ({ ...a, [k]: v }));

  function saveLead(a: Answers) {
    lead.current = fetch("/api/3p-audit/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: a.first_name,
        email: a.email,
        offer_type: a.offer_type,
        newsletter_opt_in: a.newsletter_opt_in,
        company: honeypot,
        started_at: startedAt.current || Date.now() - 10_000,
        referrer: document.referrer || null,
        visit_id: visitId(),
        ...utm(),
      }),
    })
      .then(async (r) => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.error || "Something went wrong. Please try again.");
        leadIds.current = { id: data.id ?? null, token: data.token ?? null };
        track("lead_saved");
        return leadIds.current;
      })
      .catch((e: Error) => {
        lead.current = null; // allow a retry
        throw e;
      });
    return lead.current;
  }

  async function finish(a: Answers) {
    setBusy(true);
    setError("");
    let ids = leadIds.current;
    try {
      ids = lead.current ? await lead.current : await saveLead(a);
    } catch (e) {
      setBusy(false);
      setError((e as Error).message);
      setStep(1);
      return;
    }
    let qualified = isQualified(a.offer_type, a.revenue_band);
    try {
      const r = await fetch("/api/3p-audit/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: ids.id,
          token: ids.token,
          first_name: a.first_name,
          email: a.email,
          offer_type: a.offer_type,
          revenue_band: a.revenue_band || null,
          posting_status: a.posting_status || null,
          instagram: a.instagram ? cleanHandle(a.instagram) || null : null,
          phone: a.phone.trim() ? cleanPhone(a.phone, a.phone_country) || null : null,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (typeof data.qualified === "boolean") qualified = data.qualified;
    } catch {}
    track("completed");
    try {
      sessionStorage.removeItem(STORE_KEY);
    } catch {}
    setBusy(false);
    setDone({ qualified });
  }

  function next(updated: Answers = answers) {
    setError("");
    const s = STEPS[step];
    if (s.kind === "name" && !updated.first_name.trim()) return setError("Please add your first name.");
    if (s.kind === "email" && !EMAIL_RE.test(updated.email.trim()))
      return setError("Please check your email, for example name@gmail.com");
    if (s.kind === "phone" && updated.phone.trim() && !cleanPhone(updated.phone, updated.phone_country)) {
      const c = countries().find((x) => x.code === updated.phone_country);
      return setError(
        `That number doesn't look right for ${c ? c.name : "that country"}. Check the digits, or pick another country code.`,
      );
    }
    if (s.kind === "instagram" && updated.instagram.trim() && !cleanHandle(updated.instagram))
      return setError("That doesn't look like an Instagram handle. Try @yourname, or skip.");
    track("step_done", step + 1);
    // Name, email and offer are in: save the lead now, so it isn't lost if they stop here.
    if (s.kind === "choice" && s.key === "offer_type" && !lead.current) {
      saveLead(updated).catch((e: Error) => {
        setError(e.message);
        setStep(1);
      });
    }
    if (step === TOTAL - 1) return finish(updated);
    setStep(step + 1);
  }

  function pick(key: ChoiceStep["key"], value: string) {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);
    setTimeout(() => next(updated), 180);
  }

  if (!open) return null;

  const s = STEPS[step];
  const bookingHref = `${BOOKING_URL}${BOOKING_URL.includes("?") ? "&" : "?"}name=${encodeURIComponent(
    answers.first_name,
  )}&email=${encodeURIComponent(answers.email)}`;

  return (
    <div className={styles.overlay} role="presentation" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label={done ? "Your 3P Self-Audit" : "Get the 3P audit"}
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className={styles.sheetTop}>
          {!done && step > 0 ? (
            <button type="button" className={styles.iconBtn} onClick={() => setStep(step - 1)} aria-label="Back">
              ←
            </button>
          ) : (
            <span />
          )}
          {!done && (
            <div className={styles.progress} aria-label={`Question ${step + 1} of ${TOTAL}`}>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
              </div>
              <span className={styles.progressText}>
                {step + 1} of {TOTAL}
              </span>
            </div>
          )}
          <button type="button" className={styles.iconBtn} onClick={() => setOpen(false)} aria-label="Close">
            ×
          </button>
        </div>

        {done ? (
          <ThankYou name={answers.first_name} qualified={done.qualified} bookingHref={bookingHref} />
        ) : (
          <div className={styles.stepBody} key={step}>
            {s.kind === "name" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <label className={styles.question} htmlFor="a-name">
                  What&apos;s your first name?
                </label>
                <input
                  id="a-name"
                  ref={inputRef}
                  className={styles.input}
                  value={answers.first_name}
                  onChange={(e) => set("first_name", e.target.value)}
                  autoComplete="given-name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  maxLength={60}
                  placeholder="First name"
                />
                {/* Honeypot: hidden from people, bots fill it in. */}
                <input
                  className={styles.hp}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  name="company"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" className={styles.cta}>
                  Next
                </button>
              </form>
            )}

            {s.kind === "email" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <label className={styles.question} htmlFor="a-email">
                  Where should I send your 3P audit?
                </label>
                <input
                  id="a-email"
                  ref={inputRef}
                  className={styles.input}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={answers.email}
                  onChange={(e) => set("email", e.target.value)}
                  maxLength={200}
                  placeholder="you@email.com"
                />
                <label className={styles.tick}>
                  <input
                    type="checkbox"
                    checked={answers.newsletter_opt_in}
                    onChange={(e) => set("newsletter_opt_in", e.target.checked)}
                  />
                  <span>Also send me the weekly breakdowns</span>
                </label>
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" className={styles.cta}>
                  Next
                </button>
                <p className={styles.small}>
                  Your audit opens straight after the questions and a copy goes to your inbox.{" "}
                  <a href="/3p-audit/privacy" target="_blank" rel="noopener">
                    Privacy
                  </a>
                </p>
              </form>
            )}

            {s.kind === "phone" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <label className={styles.question} htmlFor="a-phone">
                  What&apos;s your WhatsApp number?
                </label>
                <PhoneField
                  inputRef={inputRef}
                  country={(answers.phone_country || "US") as CountryCode}
                  number={answers.phone}
                  invalid={!!error}
                  onCountry={(c) => {
                    setError("");
                    set("phone_country", c);
                  }}
                  onNumber={(n) => {
                    setError("");
                    set("phone", n);
                  }}
                />
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" className={styles.cta}>
                  Next
                </button>
                <button
                  type="button"
                  className={styles.skip}
                  onClick={() => {
                    const updated = { ...answers, phone: "" };
                    setAnswers(updated);
                    next(updated);
                  }}
                >
                  Skip
                </button>
              </form>
            )}

            {s.kind === "instagram" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <label className={styles.question} htmlFor="a-ig">
                  What&apos;s your Instagram handle?
                </label>
                <input
                  id="a-ig"
                  ref={inputRef}
                  className={styles.input}
                  value={answers.instagram}
                  onChange={(e) => set("instagram", e.target.value)}
                  placeholder="@yourhandle"
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="done"
                  maxLength={60}
                  disabled={busy}
                />
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" className={styles.cta} disabled={busy}>
                  {busy ? "Getting your audit ready…" : "Send me the 3P audit"}
                </button>
                {!busy && (
                  <button
                    type="button"
                    className={styles.skip}
                    onClick={() => {
                      const updated = { ...answers, instagram: "" };
                      setAnswers(updated);
                      next(updated);
                    }}
                  >
                    Skip
                  </button>
                )}
              </form>
            )}

            {s.kind === "choice" && (
              <fieldset className={styles.fieldset} disabled={busy}>
                <legend className={styles.question}>{s.question}</legend>
                <div className={styles.choices}>
                  {s.choices.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      className={`${styles.choice} ${answers[s.key] === c.value ? styles.choiceOn : ""}`}
                      aria-pressed={answers[s.key] === c.value}
                      onClick={() => pick(s.key, c.value)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
                {error && <p className={styles.error}>{error}</p>}
                {busy ? (
                  <p className={styles.small}>Getting your audit ready…</p>
                ) : s.optional ? (
                  <button
                    type="button"
                    className={styles.skip}
                    onClick={() => {
                      const updated = { ...answers, [s.key]: "" };
                      setAnswers(updated);
                      next(updated);
                    }}
                  >
                    Skip
                  </button>
                ) : null}
              </fieldset>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ThankYou(props: { name: string; qualified: boolean; bookingHref: string }) {
  const { name, qualified, bookingHref } = props;
  return (
    <div className={styles.stepBody}>
      <h2 className={styles.thanksTitle}>It&apos;s yours{name ? `, ${name.trim()}` : ""}.</h2>
      <a
        href={PDF_PATH}
        target="_blank"
        rel="noopener"
        className={styles.preview}
        onClick={() => track("pdf_download")}
        aria-label="Open the 3P Self-Audit PDF"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/3p-audit/page-1.webp" alt="First page of the 3P Self-Audit" width={909} height={1287} />
      </a>
      <a href={PDF_PATH} target="_blank" rel="noopener" className={styles.cta} onClick={() => track("pdf_download")}>
        Download the 3P Self-Audit (PDF)
      </a>
      <p className={styles.hint}>{startHint()}</p>
      <p className={styles.small}>
        A copy is on its way to your inbox too. If you can&apos;t see it, check your promotions folder.
      </p>
      <p className={styles.small}>
        Download not opening? Tap <strong>···</strong> at the top and choose &quot;Open in browser&quot;.
      </p>

      <div className={styles.next}>
        {qualified ? (
          <>
            <h3 className={styles.nextTitle}>Want me to look at your brand myself?</h3>
            <p>Book a free call and I&apos;ll tell you which P I&apos;d fix first, and how.</p>
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener"
              className={styles.ctaDark}
              onClick={() => track("booking_click")}
            >
              Book a free call
            </a>
          </>
        ) : (
          <>
            <h3 className={styles.nextTitle}>What&apos;s next</h3>
            <p>
              I post a new breakdown every week on Instagram. When you&apos;ve done the self-score, DM me &quot;3P&quot;
              with your three scores and I&apos;ll tell you where I&apos;d start.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className={styles.ctaDark}
              onClick={() => track("instagram_click")}
            >
              Follow on Instagram
            </a>
          </>
        )}
      </div>
    </div>
  );
}

function PhoneField(props: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  country: CountryCode;
  number: string;
  invalid: boolean;
  onCountry: (c: CountryCode) => void;
  onNumber: (n: string) => void;
}) {
  const { inputRef, country, number, invalid, onCountry, onNumber } = props;
  const list = countries();
  const current = list.find((c) => c.code === country) ?? list[0];
  return (
    <div className={`${styles.phoneRow} ${invalid ? styles.phoneInvalid : ""}`}>
      <div className={styles.cc}>
        <span className={styles.ccShown} aria-hidden="true">
          <span className={styles.ccFlag}>{current.flag}</span>
          {current.dial}
          <span className={styles.ccCaret}>▾</span>
        </span>
        <select
          className={styles.ccSelect}
          aria-label="Country code"
          value={current.code}
          onChange={(e) => {
            onCountry(e.target.value as CountryCode);
            inputRef.current?.focus();
          }}
        >
          {list.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.name} ({c.dial})
            </option>
          ))}
        </select>
      </div>
      <input
        id="a-phone"
        ref={inputRef}
        className={styles.phoneInput}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        enterKeyHint="next"
        value={number}
        onChange={(e) => onNumber(e.target.value.replace(/[^\d\s()-]/g, ""))}
        maxLength={20}
        placeholder={examplePlaceholder(country)}
        aria-invalid={invalid}
      />
    </div>
  );
}
