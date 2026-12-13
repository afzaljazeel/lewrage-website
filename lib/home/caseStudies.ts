// The three client case studies on lewrage.com.
// A case study only shows on the site once `ready` is true, so nothing half-filled or made-up goes live.
// Photos go in /public/home/clients/ (square, at least 400x400).

export type CaseStudy = {
  ready: boolean;
  name: string;
  role: string; // e.g. "Founder, Acme Dental"
  handle?: string; // e.g. "@acme" (optional)
  photo: string; // e.g. "/home/clients/acme.jpg"
  before: string; // where they were
  fixed: string; // what we fixed
  results: { value: string; label: string }[]; // 2 to 3 results, e.g. { value: "40k", label: "followers in 6 months" }
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    ready: false,
    name: "Client one",
    role: "Founder",
    photo: "/home/clients/client-1.jpg",
    before: "",
    fixed: "",
    results: [],
  },
  {
    ready: false,
    name: "Client two",
    role: "Founder",
    photo: "/home/clients/client-2.jpg",
    before: "",
    fixed: "",
    results: [],
  },
  {
    ready: false,
    name: "Client three",
    role: "Founder",
    photo: "/home/clients/client-3.jpg",
    before: "",
    fixed: "",
    results: [],
  },
];
