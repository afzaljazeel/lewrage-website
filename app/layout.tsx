import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Lewrage | Personal brands for founders",
  description:
    "We build personal brands for founders with real expertise, so the right people know you, trust you and buy from you.",
  openGraph: {
    title: "Lewrage | Personal brands for founders",
    description: "We build personal brands for founders with real expertise.",
    url: "https://lewrage.com",
    siteName: "Lewrage",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
