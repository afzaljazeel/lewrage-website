"use client";

import { useEffect } from "react";

// Replace this with your actual Calendly URL
const CALENDLY_URL = "https://calendly.com/YOUR_CALENDLY_LINK";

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

  return (
    <div
      className="calendly-inline-widget"
      data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=0a0a0a&text_color=f0ebe0&primary_color=C9A84C`}
      style={{ minWidth: 320, height: 700 }}
    />
  );
}
