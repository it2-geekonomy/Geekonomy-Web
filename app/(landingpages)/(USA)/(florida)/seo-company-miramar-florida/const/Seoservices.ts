import {
  MapPin,
  FileText,
  StickyNote,
  Settings,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Local SEO targets geographic searches and improves how your website ranks for them. We focus on optimizing local signals, business NAP, location-based content, and other relevance factors."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "We optimize key on-site elements, including page titles, headings, content, internal links, URLs, and metadata, to reflect relevant search intent and provide a natural experience for site visitors."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "We audit your website to identify issues related to crawling, indexing, site speed, mobile usability, schema markup, and website architecture that could negatively impact your search performance."
    ]
  },
  {
    icon: FileText,
    title: "Content Marketing",
    desc: [
      "Valuable, search-oriented content helps your website answer customer queries and demonstrate relevance on key subjects. Our services include creating and optimizing service pages, location content, blog articles, and more based on authentic search intent."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our SEO Services for Miramar Businesses",
  intro: [
    "An effective SEO strategy can utilize more than just keywords being added to a site. Using a combination of local SEO, on-site optimization, technical SEO, and content strategies, Geekonomy tackles all aspects of improving organic search rankings.",
    "Our service will also be tailored around your website, sector, competitors, target audience and business goals. This means we will focus on the aspects with the most significant chance of improving search visibility and business opportunities.",
  ],
  card: Items,
} satisfies IconCardLayout;