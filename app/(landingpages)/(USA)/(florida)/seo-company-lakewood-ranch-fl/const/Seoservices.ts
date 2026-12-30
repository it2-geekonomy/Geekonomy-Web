import {
  MapPin,
  Settings,
  FileText,
  Link,
  Funnel,
  StickyNote,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Local SEO helps your business become more visible when potential customers search for relevant products and services in and around Lakewood Ranch. Geekonomy can optimize your local search presence through location-focused strategies, Google Business Profile optimization, local keyword targeting, citation management, review signals, and location-specific content."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "Your website needs to clearly communicate what your business offers and why it is relevant to your target audience. Our on-page SEO process focuses on keyword targeting, title tags, meta descriptions, heading structures, content optimization, internal linking, images, and search intent to create pages that are useful for both visitors and search engines."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "A strong technical foundation helps search engines crawl, understand, and index your website efficiently. Geekonomy reviews important technical elements such as site architecture, mobile usability, page speed, Core Web Vitals, XML sitemaps, robots.txt, canonical URLs, structured data, redirects, and broken links to identify areas for improvement."
    ]
  },
  {
    icon: FileText,
    title: "SEO Content Marketing",
    desc: [
      "High-quality content can help your website answer customer questions and target valuable searches throughout the buying journey. We develop content strategies around your services, target audience, search intent, and relevant topics. This can include service pages, location pages, blog content, FAQs, long-tail search topics, and comprehensive topic clusters."
    ]
  },
  {
    icon: Link,
    title: "Link Building",
    desc: [
      "Relevant and trustworthy links can contribute to a stronger website authority profile. Our link-building approach focuses on relevant industry opportunities, local mentions, useful resources, digital PR opportunities, and content that can naturally attract references from other websites."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion-Focused SEO",
    desc: [
      "Generating search traffic is only one part of a successful SEO strategy. Your website also needs to encourage visitors to take meaningful actions. We consider landing-page structure, calls to action, navigation, forms, service information, and user experience to help turn relevant organic visitors into potential customers."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our Lakewood Ranch SEO Services",
  intro: [
    "Every business has different customers, competitors, services, and growth objectives. That is why Geekonomy develops customized SEO strategies instead of applying the same checklist to every website. Our services cover the key areas needed to build stronger organic and local search visibility.",
    "As a **Lakewood ranch seo company**, we combine local SEO, on-page optimization, technical SEO, content marketing, link building, and conversion-focused strategies to create a comprehensive search marketing foundation.",
  ],
  card: Items,
  bottom: [
    "If you are searching for an **seo company lakewood ranch fl** businesses can work with for a comprehensive search strategy, Geekonomy can bring these SEO services together into a customized plan based on your business goals.",
  ],
} satisfies IconCardLayout;