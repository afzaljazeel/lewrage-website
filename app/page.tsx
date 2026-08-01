import Image from "next/image";
import type { Metadata } from "next";
import CalendlyWidget from "./CalendlyWidget";

export const metadata: Metadata = {
  title: "Lewrage — Personal Brand Agency",
};

const CALENDLY_URL = "https://calendly.com/YOUR_CALENDLY_LINK";
const YOUTUBE_VIDEO_ID = "YOUR_YOUTUBE_VIDEO_ID";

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

const callItems = [
  {
    numeral: "I",
    title: "Brand Clarity",
    body: "We go deep into your positioning, content and audience to find exactly what is blocking your growth. You leave with a clear picture of what needs to change and why.",
  },
  {
    numeral: "II",
    title: "Your Lewrage Blueprint",
    body: "We map the Lewrage System onto your brand. Specific platforms, content angles and the narrative framework that turns your expertise into authority. A plan built to execute from day one.",
  },
  {
    numeral: "III",
    title: "One Clear Direction",
    body: "We are selective about who we work with. This call gives us both the clarity to decide. You leave knowing exactly what the path forward looks like.",
  },
];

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
      {/* Background grid */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ═══════════════════════════════════
          HERO — 85vh so video peeks below
      ═══════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "85vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "72px 24px 48px",
        }}
      >
        {/* Subtle gold glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -60%)",
            width: 700,
            height: 400,
            background: "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 700 }}>
          {/* Logo */}
          <div style={{ width: 60, height: 60, margin: "0 auto 32px" }}>
            <Image src="/logo.png" alt="Lewrage" width={60} height={60} style={{ objectFit: "contain" }} />
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(48px, 7.5vw, 88px)",
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.01em",
              color: "#f0ebe0",
              marginBottom: 24,
            }}
          >
            The best founders
            <br />
            in your space are not
            <br />
            more skilled.{" "}
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>
              Just more known.
            </span>
          </h1>

          {/* Subtext */}
          <p
            style={{
              fontSize: "clamp(15px, 1.6vw, 17px)",
              lineHeight: 1.8,
              color: "rgba(240,235,224,0.52)",
              maxWidth: 520,
              margin: "0 auto 40px",
            }}
          >
            The Lewrage System has taken founders with real expertise and turned them
            into the names their entire market recognises. We install the same proven
            framework into your brand.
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
              padding: "15px 34px",
              background: "#C9A84C",
              color: "#000",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.05em",
              borderRadius: 4,
              textTransform: "uppercase",
            }}
          >
            Book a strategy call
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════
          VIDEO — starts peeking into view
      ═══════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 860,
          margin: "0 auto",
          padding: "0 24px 96px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.3)",
            marginBottom: 40,
            fontWeight: 500,
          }}
        >
          Watch before you book
        </p>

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
            title="Lewrage VSL"
          />
        </div>
      </section>

      {/* Gold divider */}
      <GoldLine />

      {/* ═══════════════════════════════════
          CALENDLY
      ═══════════════════════════════════ */}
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
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(32px, 4vw, 54px)",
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
            fontSize: 15,
            color: "rgba(240,235,224,0.4)",
            marginBottom: 48,
            lineHeight: 1.7,
          }}
        >
          Select a time. We will handle everything from there.
        </p>

        <CalendlyWidget />
      </section>

      <GoldLine />

      {/* ═══════════════════════════════════
          WHAT HAPPENS ON THE CALL
          3-column editorial cards
      ═══════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 900,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.3)",
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          On the call
        </p>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(30px, 4vw, 50px)",
            fontWeight: 500,
            lineHeight: 1.1,
            color: "#f0ebe0",
            marginBottom: 64,
          }}
        >
          What you walk away with.
        </h2>

        {/* 3-column editorial cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 0,
            textAlign: "left",
          }}
        >
          {callItems.map(({ numeral, title, body }, i) => (
            <div
              key={numeral}
              style={{
                padding: "32px 36px 40px",
                borderTop: "2px solid #C9A84C",
                borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
                position: "relative",
              }}
            >
              {/* Roman numeral */}
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 13,
                  color: "rgba(201,168,76,0.6)",
                  letterSpacing: "0.12em",
                  marginBottom: 20,
                  fontWeight: 500,
                }}
              >
                {numeral}
              </p>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(22px, 2.5vw, 28px)",
                  fontWeight: 500,
                  color: "#f0ebe0",
                  marginBottom: 14,
                  lineHeight: 1.15,
                }}
              >
                {title}
              </h3>

              {/* Body */}
              <p
                style={{
                  fontSize: 14,
                  color: "rgba(240,235,224,0.45)",
                  lineHeight: 1.85,
                }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 64 }}>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "15px 34px",
              background: "#C9A84C",
              color: "#000",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.05em",
              borderRadius: 4,
              textTransform: "uppercase",
            }}
          >
            Claim your spot
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>

      <GoldLine />

      {/* ═══════════════════════════════════
          CLIENT WALL
      ═══════════════════════════════════ */}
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
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(240,235,224,0.3)",
            marginBottom: 16,
            fontWeight: 500,
          }}
        >
          Founders we have worked with
        </p>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 46px)",
            fontWeight: 500,
            lineHeight: 1.12,
            color: "#f0ebe0",
            marginBottom: 56,
          }}
        >
          The names behind the brands.
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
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
                padding: "9px 18px 9px 9px",
                borderRadius: 999,
                border: "1px solid rgba(201,168,76,0.16)",
                background: "rgba(201,168,76,0.03)",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#C9A84C",
                }}
              >
                {initials}
              </div>
              <div style={{ textAlign: "left" }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#f0ebe0", lineHeight: 1.2 }}>{name}</p>
                <p style={{ fontSize: 10, color: "rgba(240,235,224,0.35)", marginTop: 2 }}>{handle}</p>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            marginTop: 36,
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontSize: 17,
            color: "rgba(240,235,224,0.25)",
          }}
        >
          And many more.
        </p>
      </section>

      <GoldLine />

      {/* ═══════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 600,
          margin: "0 auto",
          padding: "96px 24px 112px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(38px, 6vw, 68px)",
            fontWeight: 600,
            lineHeight: 1.06,
            color: "#f0ebe0",
            marginBottom: 20,
          }}
        >
          The window to work
          with us is{" "}
          <span style={{ color: "#C9A84C", fontStyle: "italic" }}>small.</span>
        </h2>
        <p
          style={{
            fontSize: 15,
            color: "rgba(240,235,224,0.42)",
            lineHeight: 1.85,
            marginBottom: 44,
          }}
        >
          We keep our roster intentionally tight. Every client gets the full weight
          of the Lewrage System. If you are serious about your brand, the call is
          where it starts.
        </p>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "17px 40px",
            background: "#C9A84C",
            color: "#000",
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: "0.05em",
            borderRadius: 4,
            textTransform: "uppercase",
          }}
        >
          Book your call now
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </section>

      {/* Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "24px 40px",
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
          <div style={{ width: 26, height: 26 }}>
            <Image src="/logo.png" alt="Lewrage" width={26} height={26} style={{ objectFit: "contain" }} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(240,235,224,0.35)", fontFamily: "var(--font-sans)" }}>
            Lewrage
          </span>
        </div>
        <p style={{ fontSize: 11, color: "rgba(240,235,224,0.2)", letterSpacing: "0.04em" }}>
          © {new Date().getFullYear()} Lewrage Agency
        </p>
      </footer>
    </main>
  );
}

function GoldLine() {
  return (
    <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.22) 30%, rgba(201,168,76,0.22) 70%, transparent)" }} />
    </div>
  );
}
