import {
  MapPin,
  Search,
  FileText,
  Settings,
  Compass,
  Link,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO & Google Business Profile Optimization",
    desc: [
      "We optimize your local search presence so customers can more easily discover your business when searching for relevant products and services in the Casselberry area. Our work can include Google Business Profile optimization, local landing pages, business information consistency, review strategy, local citations, and other location-focused signals."
    ]
  },
  {
    icon: Search,
    title: "Keyword Research & Search Intent",
    desc: [
      "We identify search terms that align with your services and customer needs. Rather than targeting keywords simply because they have search volume, we consider the intent behind each query and map valuable terms to the appropriate pages."
    ]
  },
  {
    icon: FileText,
    title: "On-Page SEO",
    desc: [
      "We optimize important elements across your website, including title tags, meta descriptions, headings, URLs, internal links, content structure, images, and relevant structured data. These improvements help search engines understand your pages while making the content easier for visitors to navigate."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Technical SEO helps ensure search engines can efficiently crawl, understand, and index your website. Depending on the site, our work may address mobile usability, site architecture, indexing issues, redirects, canonicalization, page performance, and other technical factors."
    ]
  },
  {
    icon: Compass,
    title: "Local Content Strategy",
    desc: [
      "We develop useful content around your services, customers, and target locations. Service pages, location-focused content, FAQs, and educational resources can help your website address different stages of the customer journey."
    ]
  },
  {
    icon: Link,
    title: "Authority & Link Building",
    desc: [
      "A strong SEO strategy can also benefit from relevant, trustworthy references from other websites. We focus on building a natural authority profile through appropriate link opportunities, local citations, industry relationships, and quality content."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our Casselberry SEO Services",
  intro: [
    "Every business has different customers, competitors, services, and growth objectives. That is why Geekonomy builds SEO campaigns around the specific opportunities available to your business rather than relying on a one-size-fits-all approach.",
    "Our seo company casselberry Florida services bring together local SEO, technical optimization, keyword research, content development, on-page SEO, authority building, and performance tracking. Each component works together to improve search visibility while creating a better experience for the people who visit your website.",
  ],
  card: Items,
} satisfies IconCardLayout;