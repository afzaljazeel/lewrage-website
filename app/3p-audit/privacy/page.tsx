import type { Metadata } from "next";
import styles from "../audit.module.css";

export const metadata: Metadata = { title: "Privacy | The 3P Self-Audit | Lewrage" };

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <section className={styles.section}>
        <h1 className={styles.h2}>Privacy</h1>
        <p>
          When you ask for the 3P Self-Audit, Lewrage stores only what the form asks for: your first name, email, your
          answers to the questions, your WhatsApp number and Instagram handle if you choose to give them, and which link
          brought you to the page.
        </p>
        <p>
          We use it to send you the audit, to understand who the audit helps, and to reply if you get in touch. If you
          ticked &quot;Also send me the weekly breakdowns&quot;, we&apos;ll also email you new breakdowns. You can
          unsubscribe from any email.
        </p>
        <p>
          We don&apos;t sell your details. The page uses no advertising cookies. It counts anonymous visits so we know
          which posts send people here.
        </p>
        <p>
          To see, change or delete what we hold about you, email{" "}
          <a href="mailto:afzal@lewrage.com">afzal@lewrage.com</a>.
        </p>
        <p>
          <a href="/">← Back to the 3P Self-Audit</a>
        </p>
      </section>
    </main>
  );
}
