"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { CaseResult, CaseStep, CaseStudy } from "@/lib/home/caseStudies";
import styles from "./cases.module.css";

const STEPS = ["Before", "What we fixed", "Results"] as const;
const STEP_KEYS: CaseStep[] = ["before", "fixed", "results"];

/** Splits "$12,000+" into { prefix: "$", num: 12000, decimals: 0, suffix: "+" } so the number can count up. */
function parseValue(value: string) {
  const m = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const raw = m[2].replace(/,/g, "");
  return {
    prefix: m[1],
    num: parseFloat(raw),
    decimals: raw.includes(".") ? raw.split(".")[1].length : 0,
    comma: m[2].includes(","),
    suffix: m[3],
  };
}

function CountUp({ value, run }: { value: string; run: boolean }) {
  const parsed = parseValue(value);
  const [shown, setShown] = useState(parsed ? 0 : null);

  useEffect(() => {
    if (!parsed || !run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(parsed.num);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(parsed.num * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, run]);

  if (!parsed || shown === null) return <>{value}</>;
  const n = shown.toFixed(parsed.decimals);
  const formatted = parsed.comma
    ? Number(n).toLocaleString("en-US", {
        minimumFractionDigits: parsed.decimals,
      })
    : n;
  return (
    <>
      {parsed.prefix}
      {formatted}
      {parsed.suffix}
    </>
  );
}

function Results({ results, run }: { results: CaseResult[]; run: boolean }) {
  return (
    <ul className={styles.results}>
      {results.map((r, i) => (
        <li key={r.label} style={{ animationDelay: `${i * 90}ms` }}>
          <span className={styles.resultValue}>
            <CountUp value={r.value} run={run} />
          </span>
          <span className={styles.resultLabel}>{r.label}</span>
        </li>
      ))}
    </ul>
  );
}

function Slides({ c, step }: { c: CaseStudy; step: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const list = c.slides?.[STEP_KEYS[step]];
  const slides = list && list.length > 0 ? list : null;

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el || !slides) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    setIndex(0);
  }, [c.slug, step]);

  if (!slides) {
    return (
      <div className={styles.media}>
        <Image
          unoptimized={c.photo.endsWith(".svg")}
          className={styles.mediaPhoto}
          src={c.photo}
          alt={c.name}
          fill
          sizes="(max-width: 860px) 100vw, 460px"
        />
      </div>
    );
  }

  return (
    <div className={styles.media}>
      <div
        key={`${c.slug}-${step}`}
        className={styles.track}
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label={`${c.name}'s story, slides`}
      >
        {slides.map((src, i) => (
          <div key={src} className={styles.slide}>
            <Image
              unoptimized={src.endsWith(".svg")}
              src={src}
              alt={`${c.name}, slide ${i + 1}`}
              fill
              sizes="(max-width: 860px) 100vw, 460px"
            />
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowL}`}
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowR}`}
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            aria-label="Next slide"
          >
            →
          </button>
          <span className={styles.count} aria-hidden="true">
            {STEPS[step]} · {index + 1}/{slides.length}
          </span>
          <div className={styles.dots} aria-hidden="true">
            {slides.map((s, i) => (
              <span key={s} className={i === index ? styles.dotOn : styles.dot} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function CaseStudies({ cases, draft }: { cases: CaseStudy[]; draft?: boolean }) {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);
  const c = cases[active];

  // Reveal on first scroll into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (i: number, focus = false) => {
    const next = (i + cases.length) % cases.length;
    setActive(next);
    setStep(0);
    if (focus) tabs.current[next]?.focus();
  };

  const onTabKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") pick(active + 1, true);
    else if (e.key === "ArrowLeft") pick(active - 1, true);
    else return;
    e.preventDefault();
  };

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 60) return;
    // Swipe left = forward through the story, then on to the next client.
    if (dx < 0) {
      if (step < STEPS.length - 1) setStep(step + 1);
      else pick(active + 1);
    } else if (step > 0) setStep(step - 1);
  };

  const last = step === STEPS.length - 1;

  return (
    <div ref={root} className={`${styles.wrap} ${seen ? styles.seen : ""}`}>
      {/* Who: pick a client */}
      <div className={styles.people} role="tablist" aria-label="Clients" onKeyDown={onTabKey}>
        {cases.map((p, i) => (
          <button
            key={p.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`case-tab-${p.slug}`}
            aria-selected={i === active}
            aria-controls="case-stage"
            tabIndex={i === active ? 0 : -1}
            className={`${styles.person} ${i === active ? styles.personOn : ""}`}
            onClick={() => pick(i)}
          >
            <span className={styles.avatar}>
              <Image unoptimized={p.photo.endsWith(".svg")} src={p.photo} alt="" width={56} height={56} />
            </span>
            <span className={styles.personText}>
              <span className={styles.personName}>{p.name}</span>
              <span className={styles.personRole}>{p.role}</span>
            </span>
            <span className={styles.personNum} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      {/* The story */}
      <div
        id="case-stage"
        role="tabpanel"
        aria-labelledby={`case-tab-${c.slug}`}
        className={styles.stage}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Slides c={c} step={step} />

        <div className={styles.story} key={c.slug}>
          {draft && !c.ready && <span className={styles.draft}>Draft: not shown on the live site yet</span>}
          <p className={styles.who}>
            {c.name}
            {c.handle ? <span className={styles.handle}> {c.handle}</span> : null}
          </p>
          <p className={styles.roleLine}>{c.role}</p>
          <h3 className={styles.headline}>{c.headline}</h3>

          <div className={styles.steps} role="tablist" aria-label={`${c.name}'s story`}>
            {STEPS.map((s, i) => (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={i === step}
                className={`${styles.stepTab} ${i === step ? styles.stepOn : ""} ${i < step ? styles.stepDone : ""}`}
                onClick={() => setStep(i)}
              >
                <span className={styles.stepDot} aria-hidden="true" />
                {s}
              </button>
            ))}
            <span className={styles.stepBar} aria-hidden="true">
              <span style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} />
            </span>
          </div>

          <div className={styles.panel} key={`${c.slug}-${step}`}>
            {step === 0 && <p className={styles.before}>{c.before}</p>}
            {step === 1 && (
              <ol className={styles.fixed}>
                {c.fixed.map((f, i) => (
                  <li key={f} style={{ animationDelay: `${i * 80}ms` }}>
                    {f}
                  </li>
                ))}
              </ol>
            )}
            {step === 2 && (
              <>
                <Results results={c.results} run={step === 2} />
                {c.quote && (
                  <blockquote className={styles.quote}>
                    <p>&ldquo;{c.quote}&rdquo;</p>
                    <cite>{c.name.split(" ")[0]}</cite>
                  </blockquote>
                )}
              </>
            )}
          </div>

          {!(last && cases.length === 1) && (
            <button type="button" className={styles.next} onClick={() => (last ? pick(active + 1) : setStep(step + 1))}>
              {last ? `Next: ${cases[(active + 1) % cases.length].name}'s story` : STEPS[step + 1]}
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
