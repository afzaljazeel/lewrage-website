// The three client case studies on lewrage.com, taken from the Lewrage Instagram carousels.
// On the live site a case study only shows once `ready` is true, so nothing half-filled goes live.
// Preview deployments and localhost show every case study (marked "Draft" if not ready).
// Images live in /public/home/clients/<slug>/: photo.webp (square) and the carousel slides (1080x1350).

export type CaseResult = {
  value: string; // e.g. "40k", "3x", "$12,000", "120+" (the number counts up on screen)
  label: string;
};

export type CaseStep = "before" | "fixed" | "results";

export type CaseStudy = {
  ready: boolean;
  slug: string;
  name: string;
  role: string;
  handle?: string;
  photo: string; // square photo
  headline: string; // one line, the big change
  before: string; // where they were
  fixed: string[]; // what we fixed, 2 to 4 short points
  results: CaseResult[]; // 2 to 3 results
  quote?: string; // optional, shown under the results
  slides?: Record<CaseStep, string[]>; // carousel slides shown for each step
};

const slides = (slug: string, from: number, to: number) =>
  Array.from(
    { length: to - from + 1 },
    (_, i) => `/home/clients/${slug}/${slug}-${String(from + i).padStart(2, "0")}.webp`,
  );

export const CASE_STUDIES: CaseStudy[] = [
  {
    ready: true,
    slug: "ashia",
    name: "Ashia Thompson",
    role: "CPA, founder of Top-Tier Accounting Services",
    handle: "@ashiathompsoncpa",
    photo: "/home/clients/ashia/photo.webp",
    headline: "She was the best-kept secret in finance.",
    before:
      "A Certified Public Accountant and co-founder of EPIC Investments in Dubai, helping high-income entrepreneurs reduce taxes legally across borders. She had the expertise, the track record and the vision to become the CPA to the 1%. But she was invisible outside her existing network, and production took time she didn't have.",
    fixed: [
      "Rebuilt her brand positioning around who she actually is, and defined her ICP with precision",
      "Restructured her service offers to reflect the caliber of her work",
      "Took production off her plate, with shoot days planned around her real life",
      "Built her service pages, sales funnels and CRM, and ran the full rollout",
    ],
    results: [
      { value: "50,000", label: "followers in 90 days" },
      { value: "700K+", label: "views on her first video" },
      { value: "$4,997", label: "first 1-on-1 sale, before her offer was even finalised" },
    ],
    quote: "I know how important it is to not lead people with how much I make, but with knowledge.",
    slides: { before: slides("ashia", 1, 6), fixed: slides("ashia", 7, 12), results: slides("ashia", 13, 19) },
  },
  {
    ready: true,
    slug: "ehsan",
    name: "Ehsan",
    role: "Founder, HalalHustle.io",
    handle: "@ehsanszz",
    photo: "/home/clients/ehsan/photo.webp",
    headline: "He had the audience. Just not the right one.",
    before:
      "A Dubai-based entrepreneur who went from cafeteria shifts to a 7-figure ecom business at 22. He had a massive audience, but it came for the lifestyle: the cars, the aesthetics, the highlights. Not for what he could actually do for them, so the views weren't converting.",
    fixed: [
      "Repositioned his brand away from lifestyle content, toward young entrepreneurs ready to take action",
      "Rebuilt the content strategy from the ground up, every piece with a clear purpose and audience",
      "Ran 90% of operations: scripting, content creation, shoot days and distribution",
      "Built the pathway to his 1 Million Blueprint webinar launch",
    ],
    results: [
      { value: "300K", label: "follower milestone" },
      { value: "12K", label: "new followers in three weeks, the right ones" },
      { value: "592K", label: "views on a single video" },
    ],
    quote:
      "I have worked with many agencies but none of them come close to Afzal and Khaleel's expertise and their team's execution.",
    slides: { before: slides("ehsan", 1, 7), fixed: slides("ehsan", 8, 11), results: slides("ehsan", 12, 15) },
  },
  {
    ready: true,
    slug: "myles",
    name: "Myles Moore",
    role: "Founder, 7Secure and Hukm International",
    photo: "/home/clients/myles/photo.webp",
    headline: "25 years building other people's legacies. Now it's his turn.",
    before:
      "A New York-born entrepreneur, former NYPD Lieutenant and private equity operator. He runs 7Secure, a 24/7 armed security firm across 5 states and 2 countries. He had more knowledge and credibility than most people in his space, but he wasn't visible, and he had no time to figure it out.",
    fixed: [
      "Built his brand positioning around who he actually is, and defined his ICP",
      "Engineered every piece of content to reflect the depth of what he knows",
      "Handled everything from production to distribution and monetisation",
      "Packaged 25 years of experience into content that reached exactly the right people",
    ],
    results: [
      { value: "4", label: "new clients" },
      { value: "5 figures", label: "in the first month, from one video" },
      { value: "25", label: "years of experience, now a trademarked personal brand" },
    ],
    slides: { before: slides("myles", 1, 7), fixed: slides("myles", 8, 9), results: slides("myles", 10, 14) },
  },
];
