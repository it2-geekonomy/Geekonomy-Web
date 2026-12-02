import {
  Search,
  MapPin,
  Settings,
  FileText,
  Link,
  StickyNote,
  ClipboardCheck,
  ALargeSmall,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: StickyNote,
    title: "On-pageSEO",
    desc: [
      "Structure the page properly and optimize headings, meta-data, internal linking, and copy based on specific search intent."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Handle crawl, index, site architecture, mobile performance and other related technical factors on each website."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Keyword Research",
    desc: [
      "Generate specific, pertinent, commercial, local and long tail term searches."
    ]
  },
  {
    icon: FileText,
    title: "Content SEO",
    desc: [
      "Create valuable, search intent driven content that can help boost topical relevance and cater to the queries of your potential customers."
    ]
  },
  {
    icon: Link,
    title: "Links Building",
    desc: [
      "Generate a variety of quality backlinks which will bring positive measures to your sites authority, trust and ranking."
    ]
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Become more visible for Palm Harbor-related searches by optimizing locally, working on your Google Business Profile, citations, and your location-specific approach."
    ]
  },
  {
    icon: Search,
    title: "SEO Audits",
    desc: [
      "Recognize technical, content, on page and local opportunities that could be hurting your organic search results."
    ]
  },
  {
    icon: ClipboardCheck,
    title: "Report & Analyze",
    desc: [
      "The success of your SEO efforts by monitoring important metrics to see how your SEO investment is increasing your visibility, traffic, and leads."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "SEO Services We Provide",
  intro: [
    "SEO isn‘t just about optimizing a handful of pages to appear prominently in the search results. Geekonomy takes a comprehensive approach to SEO that blends all the necessary techniques to create a much more powerful online presence and lasting market position for your Palm Harbor business.",
  ],
  card: Items,
  bottom: [
    "Your **Palm Harbor SEO company** uses one integrated approach to develop a plan specifically tailored to your website, competitors, industry, and business objectives, instead of offering you a one size fits all Palm Harbor SEO package.",
  ],
} satisfies IconCardLayout;