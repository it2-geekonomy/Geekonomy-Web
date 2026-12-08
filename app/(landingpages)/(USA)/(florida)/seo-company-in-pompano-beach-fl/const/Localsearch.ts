import type { ImageCardContent } from "@/lib/constants/Landingpagetypes";

export const Lists = [
    {
      image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Customers.webp",
      title: "Reach Customers Searching in Your Area",
      desc: "Many customers are likely to search for a local business by adding local terms as part of the query. The more you optimize your Pompano Beach website and presence around those searches, the more chances you have for being introduced to customers in your service area.",
    },
    { 
      image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/google-map.webp",
      title: "Build Visibility Across Google",
      desc: "Local SEO isn’t solely about rankings and visibility in the organic listings. You have the opportunity to get visibility in Google universal search, local listings and your Google Business Profile. Relevant content, uniform business information, well-optimised service pages and a detailed profile can all contribute to increasing your local relevance.",
    },
    {
      image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Local-Search-Signals.webp",
      title: "Compete for High-Intent Searches",
      desc: "Individuals who are new to Pompano Beach and seeking a particular service might just be a few clicks away from converting. Capturing these high-intent searches can enable your business to direct its SEO strategies towards search phrases that will trigger tangible conversions, calls, inquiries, bookings or sales.",
    },
  ];

export const localSearchContent = {
  label: "Local Search",
  heading: "Why Businesses Need Local SEO in Pompano Beach",
  intro: [
    "Pompano Beach businesses then face tough competition for customers who are searching on Google for local services, products or businesses. Absent an effective local SEO strategy, your site might not show up for searches with high local and commercial intent.",
  ],
  items: Lists,
  columns: 3,
} satisfies ImageCardContent;