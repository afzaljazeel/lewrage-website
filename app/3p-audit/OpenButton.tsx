"use client";

import styles from "./audit.module.css";

/** The yellow "Get the 3P audit" button. Opens the one-question-at-a-time form. */
export default function OpenButton({ label = "Get the 3P audit", small = false }: { label?: string; small?: boolean }) {
  return (
    <button
      type="button"
      className={small ? styles.navCta : styles.cta}
      onClick={() => window.dispatchEvent(new Event("open-3p-audit"))}
    >
      {label}
      {!small && (
        <span aria-hidden="true" className={styles.ctaArrow}>
          →
        </span>
      )}
    </button>
  );
}
