"use client";

import { useEffect } from "react";

const BASE = process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/afzaljazeel/30min";

export default function CalendlyWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Dark embed to match the site (colour options apply on Calendly plans that support them).
  const url = `${BASE}${BASE.includes("?") ? "&" : "?"}hide_gdpr_banner=1&background_color=111111&text_color=ffffff&primary_color=ffee8c`;

  return <div className="calendly-inline-widget" data-url={url} style={{ width: "100%", minWidth: 0, height: 700 }} />;
}
