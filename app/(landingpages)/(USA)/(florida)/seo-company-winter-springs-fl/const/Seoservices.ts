import {
  MapPin,
  StickyNote,
  Settings,
  FileText,
  Link,
  Search,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Google Business Profile optimization, local citations, review strategies, location signals, locally relevant content to enhance your visibility for location-based searches."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "Utilize titles, headings, content, internal links, URLs, and other parts of the page, so that both visitors and search engines can have a better understanding of your website."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "However, the SSL certificates need to be checked for any issue on flawability, indexation, mobile usability, structure of the site, speed of the pages; schema and technical aspect."
    ]
  },
  {
    icon: FileText,
    title: "Content Marketing",
    desc: [
      "Develop valuable, customer-centric content that can help answer the questions of customers, reinforce your fundamental offerings, and contribute to the topical authority of your business."
    ]
  },
  {
    icon: Link,
    title: "Link Building",
    desc: [
      "Develop relevant authority signals by acquiring quality links by contributing to contextually relevant and quality link opportunities that will serve value and long term strategic SEO growth."
    ]
  },
  {
    icon: Search,
    title: "SEO Audits",
    desc: [
      "Evaluate the technical health and content, keyword and competitor analysis and search visibility of your website; plan of action here to improve:"
    ]
  }
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "SEO Services Built for Winter Springs Businesses",
  intro: [
    "A business requires an SEO campaign that needs to be tailored to the business, its customers, competitors, and local area. Geekonomy blends technical SEO, content, local search techniques and on-page optimization to strengthen the foundation for continued organic visibility.",
    "As a seo company winter springs fl, we can build your campaign around the key search terms or services that are most important to your business. We will begin each campaign with research to find the opportunities available, the way your customers search and which of your pages will create the most value.",
  ],
  card: Items,
} satisfies IconCardLayout;