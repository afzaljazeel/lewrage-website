import Image from "next/image";
import styles from "./audit.module.css";
import OpenButton from "./OpenButton";
import AuditFlow from "./AuditFlow";

// One real, shareable proof line for under the hero cards. Leave empty until Afzal supplies one:
// the line is hidden when empty, so nothing made-up ever shows.
const PROOF_LINE = "";

// Small photo of Afzal for the about strip, e.g. "/3p-audit/afzal.jpg". Hidden when empty.
const ABOUT_PHOTO = "";

function Underline() {
  return (
    <svg className={styles.underline} viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 12 C 60 5, 120 4, 180 7 S 270 12, 296 6" />
    </svg>
  );
}

export default function AuditPage() {
  return (
    <div className={styles.shell}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <a href="https://lewrage.com" className={styles.brand} aria-label="Lewrage">
            <Image src="/logo-mark-gold.png" alt="" width={30} height={24} priority />
            <span className={styles.wordmark}>LEWRAGE</span>
          </a>
          <OpenButton label="Get the audit" small />
        </div>
      </header>
      <main className={styles.page}>
        {/* 1. Hero */}
        <section className={styles.hero}>
          <h1 className={styles.h1}>
            <span className={styles.lev}>
              Leverage
              <Underline />
            </span>{" "}
            your personal brand.
          </h1>
          <p className={styles.sub}>Audit your brand in 10 minutes and find out what is costing you clients.</p>
          <OpenButton />

          <div className={styles.stack} aria-hidden="true">
            <div className={`${styles.card} ${styles.card1}`}>
              <Image
                src="/3p-audit/page-2-blur.webp"
                alt=""
                width={909}
                height={1287}
                sizes="(max-width: 600px) 40vw, 220px"
              />
            </div>
            <div className={`${styles.card} ${styles.card2}`}>
              <Image
                src="/3p-audit/page-1-blur.webp"
                alt=""
                width={909}
                height={1287}
                sizes="(max-width: 600px) 46vw, 250px"
                priority
              />
            </div>
            <div className={`${styles.card} ${styles.card3}`}>
              <Image
                src="/3p-audit/page-4-blur.webp"
                alt=""
                width={909}
                height={1287}
                sizes="(max-width: 600px) 40vw, 220px"
              />
            </div>
            <span className={`${styles.tag} ${styles.tag1}`}>Person</span>
            <span className={`${styles.tag} ${styles.tag2}`}>Proof</span>
            <span className={`${styles.tag} ${styles.tag3}`}>Promise</span>
          </div>
          {PROOF_LINE && <p className={styles.proof}>{PROOF_LINE}</p>}
        </section>

        {/* 2. What it is */}
        <section className={styles.section}>
          <h2 className={styles.h2}>The 3P Self-Audit, by Afzal Jazeel</h2>
          <p>
            The exact system I use to build profitable personal brands for founders, turned into a self-audit. You score
            your <span className={styles.p}>Person</span>, your <span className={styles.p}>Proof</span> and your{" "}
            <span className={styles.p}>Promise</span>, and see which one is costing you clients.
          </p>
          <Image
            className={styles.venn}
            src="/3p-audit/3p-venn.svg"
            alt="The 3P Method: Person, Proof and Promise overlap into Authority, Connection, Trust and One of One"
            width={600}
            height={560}
          />
        </section>

        {/* 3. What's inside */}
        <section className={styles.section}>
          <h2 className={styles.h2}>What&apos;s inside</h2>
          <ul className={styles.list}>
            <li>The 3P Method</li>
            <li>Self-scoring guideline</li>
            <li>How to use it for your exact scenario</li>
          </ul>
          <p className={styles.forWho}>
            For founders with a service or expert business who get views but not enough clients.
          </p>
          <OpenButton />
        </section>

        {/* 5. About + where to go next */}
        <section className={`${styles.section} ${styles.about}`}>
          {ABOUT_PHOTO && (
            <Image className={styles.photo} src={ABOUT_PHOTO} alt="Afzal Jazeel" width={72} height={72} />
          )}
          <p>
            I&apos;m Afzal, founder of Lewrage. For the last year and a half I&apos;ve been building personal brands for
            founders, from the foundation and scripting to filming and editing. The 3P Method is the system behind all
            of it.
          </p>
          <a className={styles.textLink} href="https://lewrage.com/#book">
            Already know you want help? See how I work with founders →
          </a>
        </section>

        <footer className={styles.footer}>
          © Lewrage · <a href="/3p-audit/privacy">Privacy</a>
        </footer>

        <AuditFlow />
      </main>
    </div>
  );
}
