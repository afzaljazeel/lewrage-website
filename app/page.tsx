import Image from "next/image";
import type { Metadata } from "next";
import CalendlyWidget from "./CalendlyWidget";

export const metadata: Metadata = {
  title: "Lewrage — Personal Brand Agency",
};

// ─── Replace these with your actual Calendly link ─────────────────────────────
const CALENDLY_URL = "https://calendly.com/YOUR_CALENDLY_LINK";

// ─── Replace with your actual unlisted YouTube video ID ───────────────────────
const YOUTUBE_VIDEO_ID = "YOUR_YOUTUBE_VIDEO_ID";

// ─── Clients / social proof ───────────────────────────────────────────────────
// Replace initials + names with your actual clients
const clients = [
  { initials: "AK", name: "Ahmad K.", handle: "@ahmadkfounder" },
  { initials: "SR", name: "Sara R.", handle: "@sarareads" },
  { initials: "MT", name: "Marcus T.", handle: "@marcustbuilds" },
  { initials: "LN", name: "Lena N.", handle: "@lenagrowth" },
  { initials: "JB", name: "James B.", handle: "@jamesbfounder" },
  { initials: "PW", name: "Priya W.", handle: "@priyaworks" },
  { initials: "OM", name: "Omar M.", handle: "@omarmakes" },
  { initials: "CE", name: "Claire E.", handle: "@claireelev" },
  { initials: "RD", name: "Ravi D.", handle: "@ravibuilds" },
  { initials: "KL", name: "Kai L.", handle: "@kaileverages" },
];

// ─── What they get on the call ────────────────────────────────────────────────
const callItems = [
  {
    number: "01",
    title: "Brand audit",
    body: "We look at where you are right now — content, positioning, audience quality — and tell you exactly what's holding your brand back.",
  },
  {
    number: "02",
    title: "Growth roadmap",
    body: "A personalised strategy for your platforms, content angles, and the narrative that makes your audience want to follow you obsessively.",
  },
  {
    number: "03",
    title: "The honest fit check",
    body: "We only work with founders we can genuinely move the needle for. If we're the right match, you'll know exactly what working together looks like.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main
      style={{
        fontFamily: "var(--font-sans)",
        background: "#000",
        color: "#f0ebe0",
        overflowX: "hidden",
      }}
    >
      {/* ── Background grid (full page) ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.032) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ═══════════════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "80px 24px 96px",
          maxWidth: 720,
          margin: "0 auto",
        }}
      >
        {/* Logo */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            overflow: "hidden",
            marginBottom: 36,
            border: "1px solid rgba(201,168,76,0.2)",
          }}
        >
          <Image src="/logo.jpg" alt="Lewrage" width={56} height={56} style={{ objectFit: "cover" }} />
        </div>

        {/* Label */}
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#C9A84C",
            marginBottom: 28,
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
          }}
        >
          Personal Brand Agency
        </p>

        {/* Headline — Cormorant Garamond */}
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(52px, 8vw, 96px)",
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: "-0.01em",
            color: "#f0ebe0",
            marginBottom: 28,
          }}
        >
          Your name should be{" "}
          <span style={{ color: "#C9A84C", fontStyle: "italic" }}>
            the first one
          </span>{" "}
          they think of.
        </h1>

        {/* Subtext */}
        <p
          style={{
            fontSize: "clamp(15px, 1.8vw, 18px)",
            lineHeight: 1.8,
            color: "rgba(240,235,224,0.55)",
            maxWidth: 540,
            marginBottom: 44,
          }}
        >
          We build the content system, brand narrative, and growth engine that turns
          serious founders into the names their entire industry knows.
        </p>

        {/* CTA */}
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "16px 36px",
            background: "#C9A84C",
            color: "#000",
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: "0.04em",
            borderRadius: 4,
            border: "none",
            cursor: "pointer",
          }}
        >
          Book a strategy call
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>

        {/* Fine print */}
        <p style={{ marginTop: 16, fontSize: 12, color: "rgba(240,235,224,0.28)", letterSpacing: "0.04em" }}>
          Free · 30 minutes · No pitch, just strategy
        </p>
      </section>

      {/* Divider */}
      <Divider />

      {/* ═══════════════════════════════════════════════════════════════════
          VIDEO
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 860,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.35)",
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          Watch first
        </p>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(30px, 4vw, 48px)",
            fontWeight: 500,
            lineHeight: 1.15,
            color: "#f0ebe0",
            marginBottom: 40,
          }}
        >
          Why most founder brands{" "}
          <span style={{ color: "#C9A84C", fontStyle: "italic" }}>stay invisible</span>
          <br />— and how we fix that.
        </h2>

        {/* Video embed */}
        <div
          style={{
            position: "relative",
            paddingTop: "56.25%",
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(201,168,76,0.15)",
            background: "#080808",
          }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1&color=white`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Lewrage — VSL"
          />
        </div>
      </section>

      {/* Divider */}
      <Divider />

      {/* ═══════════════════════════════════════════════════════════════════
          CALENDLY
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 860,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.35)",
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          Next step
        </p>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(30px, 4vw, 52px)",
            fontWeight: 500,
            lineHeight: 1.1,
            color: "#f0ebe0",
            marginBottom: 12,
          }}
        >
          Book your strategy call.
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "rgba(240,235,224,0.45)",
            marginBottom: 48,
            lineHeight: 1.7,
          }}
        >
          Select a time that works. We&apos;ll take it from there.
        </p>

        <CalendlyWidget />
      </section>

      {/* Divider */}
      <Divider />

      {/* ═══════════════════════════════════════════════════════════════════
          WHAT YOU GET ON THE CALL
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 720,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.35)",
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          On the call
        </p>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 500,
            lineHeight: 1.12,
            color: "#f0ebe0",
            marginBottom: 64,
          }}
        >
          What happens when
          <br />
          <span style={{ color: "#C9A84C", fontStyle: "italic" }}>we get on the phone.</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {callItems.map(({ number, title, body }, i) => (
            <div
              key={number}
              style={{
                display: "grid",
                gridTemplateColumns: "48px 1fr",
                gap: "0 28px",
                textAlign: "left",
                padding: "36px 0",
                borderTop: i === 0 ? "1px solid rgba(255,255,255,0.07)" : undefined,
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 13,
                  color: "#C9A84C",
                  letterSpacing: "0.08em",
                  paddingTop: 4,
                }}
              >
                {number}
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(20px, 2.5vw, 26px)",
                    fontWeight: 500,
                    color: "#f0ebe0",
                    marginBottom: 10,
                    lineHeight: 1.2,
                  }}
                >
                  {title}
                </p>
                <p style={{ fontSize: 14, color: "rgba(240,235,224,0.48)", lineHeight: 1.8 }}>
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 56 }}>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 36px",
              background: "#C9A84C",
              color: "#000",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.04em",
              borderRadius: 4,
            }}
          >
            Claim your spot
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <p style={{ marginTop: 14, fontSize: 12, color: "rgba(240,235,224,0.25)", letterSpacing: "0.04em" }}>
            Spots are limited — we take on new clients selectively
          </p>
        </div>
      </section>

      {/* Divider */}
      <Divider />

      {/* ═══════════════════════════════════════════════════════════════════
          CLIENT WALL
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 900,
          margin: "0 auto",
          padding: "80px 24px 96px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.35)",
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          Founders we&apos;ve worked with
        </p>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 500,
            lineHeight: 1.12,
            color: "#f0ebe0",
            marginBottom: 56,
          }}
        >
          The names behind the brands.
        </h2>

        {/* Client pill grid */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "center",
          }}
        >
          {clients.map(({ initials, name, handle }) => (
            <div
              key={handle}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 20px 10px 10px",
                borderRadius: 999,
                border: "1px solid rgba(201,168,76,0.18)",
                background: "rgba(201,168,76,0.04)",
              }}
            >
              {/* Avatar circle */}
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(201,168,76,0.12)",
                  border: "1px solid rgba(201,168,76,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#C9A84C",
                }}
              >
                {initials}
              </div>
              <div style={{ textAlign: "left" }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#f0ebe0", lineHeight: 1.2 }}>{name}</p>
                <p style={{ fontSize: 11, color: "rgba(240,235,224,0.38)", marginTop: 2 }}>{handle}</p>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            marginTop: 40,
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontSize: 18,
            color: "rgba(240,235,224,0.3)",
          }}
        >
          And many more.
        </p>
      </section>

      {/* Divider */}
      <Divider />

      {/* ═══════════════════════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 640,
          margin: "0 auto",
          padding: "96px 24px 112px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(38px, 6vw, 72px)",
            fontWeight: 600,
            lineHeight: 1.06,
            color: "#f0ebe0",
            marginBottom: 24,
          }}
        >
          The window to work with us{" "}
          <span style={{ color: "#C9A84C", fontStyle: "italic" }}>is small.</span>
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "rgba(240,235,224,0.48)",
            lineHeight: 1.8,
            marginBottom: 44,
          }}
        >
          We keep our client roster intentionally small so every brand gets
          our full attention. If you&apos;re serious about your personal brand,
          the call is where it starts.
        </p>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "18px 40px",
            background: "#C9A84C",
            color: "#000",
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 15,
            letterSpacing: "0.04em",
            borderRadius: 4,
          }}
        >
          Book your call now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 6, overflow: "hidden", border: "1px solid rgba(201,168,76,0.18)" }}>
            <Image src="/logo.jpg" alt="Lewrage" width={26} height={26} style={{ objectFit: "cover" }} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(240,235,224,0.4)", fontFamily: "var(--font-sans)" }}>
            Lewrage
          </span>
        </div>
        <p style={{ fontSize: 11, color: "rgba(240,235,224,0.2)", letterSpacing: "0.04em" }}>
          © {new Date().getFullYear()} Lewrage Agency. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

// ── Divider component ─────────────────────────────────────────────────────────
function Divider() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        maxWidth: 900,
        margin: "0 auto",
        padding: "0 24px",
      }}
    >
      <div
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2) 30%, rgba(201,168,76,0.2) 70%, transparent)",
        }}
      />
    </div>
  );
}
