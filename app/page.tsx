import Image from "next/image";
import styles from "./home.module.css";
import CalendlyWidget from "./CalendlyWidget";
import { CASE_STUDIES } from "@/lib/home/caseStudies";

const WALK_AWAY = [
  {
    title: "Where your brand is leaking clients",
    body: "We look at your Person, your Proof and your Promise together, and find the one that's holding the other two back.",
  },
  {
    title: "Your 3P plan",
    body: "The platforms, content angles and story that turn your expertise into authority, mapped to your business and your buyer.",
  },
  {
    title: "A clear next step",
    body: "Whether we work together or not, you leave knowing exactly what to fix first and what that looks like week to week.",
  },
];

function BookButton({ label = "Book a call" }: { label?: string }) {
  return (
    <a href="#book" className={styles.cta}>
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default function HomePage() {
  const cases = CASE_STUDIES.filter((c) => c.ready);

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

      {/* What you walk away with */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>On the call</p>
          <h2 className={styles.h2}>What you walk away with.</h2>
        </div>
        <div className={styles.grid}>
          {WALK_AWAY.map((item, i) => (
            <div key={item.title} className={styles.tile}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.h3}>{item.title}</h3>
              <p className={styles.muted}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case studies (each one shows only once it's filled in) */}
      {cases.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>Case studies</p>
            <h2 className={styles.h2}>Where they started, and where they are now.</h2>
          </div>
          <div className={styles.cases}>
            {cases.map((c) => (
              <article key={c.name} className={styles.case}>
                <div className={styles.caseWho}>
                  <Image className={styles.casePhoto} src={c.photo} alt={c.name} width={88} height={88} />
                  <div>
                    <h3 className={styles.h3}>{c.name}</h3>
                    <p className={styles.muted}>
                      {c.role}
                      {c.handle ? ` · ${c.handle}` : ""}
                    </p>
                  </div>
                </div>
                <div className={styles.caseCols}>
                  <div>
                    <p className={styles.label}>Before</p>
                    <p>{c.before}</p>
                  </div>
                  <div>
                    <p className={styles.label}>What we fixed</p>
                    <p>{c.fixed}</p>
                  </div>
                  <div>
                    <p className={styles.label}>Results</p>
                    <ul className={styles.results}>
                      {c.results.map((r) => (
                        <li key={r.label}>
                          <span className={styles.resultValue}>{r.value}</span>
                          <span className={styles.muted}>{r.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
