import type { ImageCardContent } from "@/lib/constants/Landingpagetypes";

export const Lists = [
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Customers.webp",
    title: "Reach Customers Searching Near You",
    desc: "People often search locally to find a business they can visit or call. Local optimization will help your website and local business listing show search engines your location and the services you offer.",
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/google-map.webp",
    title: "Build Stronger Local Search Visibility",
    desc: "A strong local search engine optimization campaign will establish your dominance for the related listings and in the overall local search environment. This may include content optimization and optimization of other signals such as your business info and relevance of location.",
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Local-Search-Signals.webp",
    title: "Turn Local Searches Into Leads",
    desc: "Visibility is merely a step towards achieving successful SEO. Your site must also provide service information simply, encourage users to take action and provide an unobstructed way for visitors to contact you. Geekonomy combines search visibility with the elements of Conversion Optimization to put your targeted local traffic to work for your business.",
  },
];

export const localSearchContent = {
  label: "Local Search",
  heading: "Why Local SEO Matters for Boynton Beach Businesses",
  intro: [
    "Local SEO can increase the visibility of your businesses to people in your local area when they are searching for the products or services you offer. Rather than general attraction by web visits, it is about targeting the potential clients in your area who are searching for exactly what you offer.",
  ],
  items: Lists,
  columns: 3,
} satisfies ImageCardContent;