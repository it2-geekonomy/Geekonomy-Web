import {
  Search,
  MapPin,
  Settings,
  FileText,
  Link,
  StickyNote,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Improve your visibility when customers search for businesses and services in Fort Walton Beach. We optimize your Google Business Profile, local landing pages, citations, reviews, and other location signals to strengthen your presence in local search and Google Maps."
    ]
  },
  {
    icon: FileText,
    title: "On-Page SEO",
    desc: [
      "We optimize important website elements including titles, headings, content, internal links, URLs, and metadata. Each page is aligned with its target search intent so visitors and search engines can quickly understand what you offer."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "A technically sound website gives search engines a clearer path to crawl, understand, and index your pages. Our technical SEO work can address site architecture, indexing, mobile usability, page speed, Core Web Vitals, canonicalization, structured data, and other technical issues."
    ]
  },
  {
    icon: Search,
    title: "Keyword Research & Content Strategy",
    desc: [
      "We identify the searches that have the strongest connection to your products or services. Rather than focusing only on high-volume terms, we build a content strategy around commercial keywords, local searches, long-tail queries, related topics, and customer questions."
    ]
  },
  {
    icon: Link,
    title: "Link Building & Authority",
    desc: [
      "Relevant links can help strengthen your website's authority and credibility. Our approach focuses on earning and building relevant links that support your market position rather than relying on low-quality or unrelated backlinks."
    ]
  },
  {
    icon: StickyNote,
    title: "Conversion-Focused SEO",
    desc: [
      "Traffic only becomes valuable when it contributes to business growth. We also consider calls-to-action, contact forms, service pages, trust signals, and other conversion elements so your organic visibility has a clear path toward generating leads."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "SEO Services for Fort Walton Beach Businesses",
  intro: [
    "A successful SEO campaign requires more than adding keywords to a website. Your technical foundation, content, local presence, authority, and user experience all influence how effectively your business can compete in search results. Geekonomy brings these elements together through a focused SEO strategy built around your goals and target customers.",
  ],
  card: Items,
  bottom: [
    "Whether you need local optimization, technical improvements, content development, or a comprehensive campaign, our SEO services are designed to work together as one growth strategy.",
  ],
} satisfies IconCardLayout;