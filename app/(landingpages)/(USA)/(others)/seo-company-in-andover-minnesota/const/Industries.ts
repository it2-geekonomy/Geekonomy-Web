import type { ImageCardContent } from "@/lib/constants/Landingpagetypes";

export const Lists = [
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Local-Service-Business.webp",
    title: "Local Service Businesses",
    desc: "Are targeted toward service-based searches.7 Boost local visibility, and promote your website to customers seeking local providers.",
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Contractors.webp",
    title: "Contractors",
    desc: "Establish visibility for identifiable service offerings, service areas, project search terms, high buyer intent keywords, in order to generate additional new inquiries.",
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/professional-services.webp",
    title: "Professional Services",
    desc: "Build content and landing pages around customer needs and improve organic visibility on services that matter.",
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/E-commerces.webp",
    title: "E-commerce Businesses",
    desc: "Tune your product and category pages, search-focused content, site architecture, and technical elements to bring more potential customers to your products.",
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/B2B-Businesses.webp",
    title: "B2B Companies",
    desc: "Target industry-related searches, educate your prospects by providing helpful content, and build organic visibility across all stages of the B2B buying process.",
  },
];

export const industriesContent = {
  label: "Industries",
  heading: "SEO Strategies Built Around Your Business",
  intro: [
    "No two companies draw in customers in the same way. The keywords, competition, buying cycle and content requirements for a contractor could be very different to that of a healthcare provider, online retailer or professional services company.",
    "A “one size fits all” approach does not exist with Geekonomy – we will build your SEO campaign according to your business model, the services/products you are offering, the target audience and the market."
  ],
  bottom: [
    "No matter if you‘re based in Andover or catering to a broader audience, our SEO strategies are determined by the searches relevant to you."
  ],
  columns: 3,
  items: Lists
} satisfies ImageCardContent;
