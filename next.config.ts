import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Open the PDF in place (works best inside Instagram's in-app browser) with a clean file name.
        source: "/3p-audit/3p-self-audit.pdf",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: 'inline; filename="Lewrage-3P-Self-Audit.pdf"' },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

export default nextConfig;
