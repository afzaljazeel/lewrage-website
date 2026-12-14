import Image from "next/image";
import styles from "./home.module.css";
import CalendlyWidget from "./CalendlyWidget";
import CaseStudies from "./CaseStudies";
import { CASE_STUDIES } from "@/lib/home/caseStudies";

function BookButton({ label = "Book a call" }: { label?: string }) {
  return (
    <a href="#book" className={styles.cta}>
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default function HomePage() {
  // Preview deployments and localhost show draft case studies so the layout can be checked.
  const isLive = process.env.VERCEL_ENV === "production";
  const cases = isLive ? CASE_STUDIES.filter((c) => c.ready) : CASE_STUDIES;

  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <a href="/" className={styles.brand} aria-label="Lewrage home">
            <Image src="/logo-mark-gold.png" alt="" width={30} height={24} priority />
            <span className={styles.wordmark}>LEWRAGE</span>
          </a>
          <a href="#book" className={styles.navCta}>
            Book a call
          </a>
        </div>
      </header>

      {/* Header */}
      <section className={styles.hero}>
        <h1 className={styles.h1}>
          The best founders in your space are not more skilled. <span className={styles.gold}>Just more known.</span>
        </h1>
        <p className={styles.sub}>
          We build personal brands for founders with real expertise, using the 3P Method: your Person, your Proof and
          your Promise. So the right people know you, trust you and buy from you.
        </p>
        <BookButton label="Book a strategy call" />
      </section>

      {/* Calendly */}
      <section id="book" className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.h2}>Book your strategy call.</h2>
          <p className={styles.muted}>Pick a time that works for you. You&apos;ll talk to me directly.</p>
        </div>
        <div className={styles.calendly}>
          <CalendlyWidget />
        </div>
      </section>

      {/* Case studies (on the live site, each one shows only once it's filled in) */}
      {cases.length > 0 && (
        <section id="results" className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>Case studies</p>
            <h2 className={styles.h2}>Where they started, and where they are now.</h2>
          </div>
          <CaseStudies cases={cases} draft={!isLive} />
        </section>
      )}

      {/* Final CTA */}
      <section className={`${styles.section} ${styles.final}`}>
        <h2 className={styles.h2}>
          Your expertise is already there. <span className={styles.gold}>Let&apos;s make it known.</span>
        </h2>
        <p className={styles.muted}>
          We keep our roster small, so every client gets the full system. The call is where it starts.
        </p>
        <BookButton label="Book your call" />
      </section>

      <footer className={styles.footer}>
        <span>© Lewrage</span>
        <a href="https://3paudit.lewrage.com">Take the free 3P Self-Audit →</a>
      </footer>
    </main>
  );
}
