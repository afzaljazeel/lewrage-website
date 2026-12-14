import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-hand", display: "swap" });

const title = "The 3P Self-Audit by Afzal Jazeel | Lewrage";
const description =
  "Score your personal brand out of 30 in 10 minutes, and find out which P is costing you clients. Free.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://3paudit.lewrage.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://3paudit.lewrage.com",
    siteName: "Lewrage",
    images: [{ url: "/3p-audit/page-1-blur.webp", width: 909, height: 1287, alt: "The 3P Self-Audit" }],
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} ${caveat.variable}`}>
      {/* The main site is dark; this page is the white Lewrage theme. */}
      <style>{`html,body{background:#fff;color:#111}`}</style>
      {children}
    </div>
  );
}
