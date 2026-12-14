// The three client case studies on lewrage.com.
// On the live site a case study only shows once `ready` is true, so nothing half-filled or made-up goes live.
// Preview deployments and localhost show every case study (marked "Draft") so the layout can be checked.
// Photos and slides go in /public/home/clients/<name>/.

export type CaseResult = {
  value: string; // e.g. "40k", "3x", "$12,000", "120+" (the number counts up on screen)
  label: string; // e.g. "followers in 6 months"
};

export type CaseStudy = {
  ready: boolean;
  slug: string; // short id, e.g. "ashia"
  name: string;
  role: string; // e.g. "Founder, Acme Dental"
  handle?: string; // e.g. "@acme" (optional)
  photo: string; // square photo, at least 400x400
  headline: string; // one line, the big change, e.g. "From posting into the void to a booked-out calendar."
  before: string; // where they were
  fixed: string[]; // what we fixed, 2 to 4 short points
  results: CaseResult[]; // 2 to 3 results
  slides?: string[]; // optional carousel slides (4:5 images), shown in a swipeable viewer
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    ready: false,
    slug: "ashia",
    name: "Ashia",
    role: "Founder",
    photo: "/home/clients/placeholder.svg",
    slides: ["/home/clients/placeholder-slide-1.svg", "/home/clients/placeholder-slide-2.svg", "/home/clients/placeholder-slide-3.svg"],
    headline: "Headline result for Ashia goes here.",
    before: "Where Ashia was before we started goes here, in one or two sentences.",
    fixed: ["First thing we fixed", "Second thing we fixed", "Third thing we fixed"],
    results: [
      { value: "0", label: "result one" },
      { value: "0", label: "result two" },
      { value: "0", label: "result three" },
    ],
  },
  {
    ready: false,
    slug: "ehsan",
    name: "Ehsan",
    role: "Founder",
    photo: "/home/clients/placeholder.svg",
    slides: ["/home/clients/placeholder-slide-1.svg", "/home/clients/placeholder-slide-2.svg", "/home/clients/placeholder-slide-3.svg"],
    headline: "Headline result for Ehsan goes here.",
    before: "Where Ehsan was before we started goes here, in one or two sentences.",
    fixed: ["First thing we fixed", "Second thing we fixed", "Third thing we fixed"],
    results: [
      { value: "0", label: "result one" },
      { value: "0", label: "result two" },
    ],
  },
  {
    ready: false,
    slug: "myles",
    name: "Myles",
    role: "Founder",
    photo: "/home/clients/placeholder.svg",
    slides: ["/home/clients/placeholder-slide-1.svg", "/home/clients/placeholder-slide-2.svg", "/home/clients/placeholder-slide-3.svg"],
    headline: "Headline result for Myles goes here.",
    before: "Where Myles was before we started goes here, in one or two sentences.",
    fixed: ["First thing we fixed", "Second thing we fixed", "Third thing we fixed"],
    results: [
      { value: "0", label: "result one" },
      { value: "0", label: "result two" },
      { value: "0", label: "result three" },
    ],
  },
];
