import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  Settings,
  FileText,
  Link,
  StickyNote,
} from "lucide-react";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Enhance your discoverability when potential clients are looking for a business or service like yours in your local market. As part of our local SEO strategy, we improve your Google Business Profile, local citations, location pages, reviews and other signals that influence local results and Google Maps."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "We choose to optimize pages of high importance to your business service pages, landing pages, use of titles and headlines, internal linking, supporting copy, etc. For each page we target the correct search intent in order for both users and search engines to understand your company‘s offering."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Technical problems. If the search engines can‘t crawl, interpret and index your site then you‘ll have a problem. We cover all areas of technical seo work including site structure, crawlability, indexation, mobile usability, page speed, Core Web Vitals, schema markup, broken links and other technical opportunities."
    ]
  },
  {
    icon: FileText,
    title: "Content Strategy",
    desc: [
      "Develop service pages, location pages, blog ideas and supporting content focused on search intent to help answer actual customer inquiries and reinforce your most lucrative offerings."
    ]
  },
  {
    icon: Link,
    title: "Link Building & Authority",
    desc: [
      "In addition to the content, a competitive SEO strategy requires authority. Geekonomy generates relevant link creation opportunities and increases your site‘s authority through good content, local signals, digital PR opportunities and other sustainable off page techniques."
    ]
  },
];

export const servicesContent = {
  label: "SEO Services",
  heading: "SEO Services Built for Chapel Hill Businesses",
  intro: [
    "A solid Search Engine Optimization plan involves more than placing keywords on a site. Geekonomy combines technical optimization, valuable content, local search signals and authoritative site/link strategies to enable businesses to compete on lucrative search terms and help get to the right customer at the right purchasing phase."
  ],
  card: Items
} satisfies IconCardLayout;
