import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  MapPin,
  Settings,
  FileText,
  Funnel,
  Link,
  StickyNote,
} from "lucide-react";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO & Google Business Profile",
    desc: [
      "Enhance your presence when customers are looking for your business and service in Carmel. We fine tune your local search presence, Google Business Profile, citations, reviews, local signals, and relevant landing pages to deepen your relationship with local searches."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "A robust website foundation can make it easier for search engines to crawl, understand and properly index your pages. We will identify and rectify any crawl and indexation problems, site architecture, mobile UX, Core Web Vitals, structured data, redirects, canonicalization, XML sitemaps and other technical issues."
    ]
  },
  {
    icon: Search,
    title: "Keyword Research & Search Intent",
    desc: [
      "We focus on finding the key searches for your business rather than chasing keywords that just have search volume. Research is performed for Carmel-specific keywords, searches that include services, commercial queries, long tail opportunities, competitor terms and informational searches that help the buying process."
    ]
  },
  {
    icon: FileText,
    title: "SEO Content Strategy",
    desc: [
      "Related content reinforces your website as a valuable resource for your services. We create service pages, supporting content, location-centred pages, FAQs, topic clusters in response to search intent & semantic relationship."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "All critical pages should “say what it‘s about” to search engines and visitors. We optimize titles, headings, outline, internal links, entities, images, meta tags, and other on-page elements."
    ]
  },
  {
    icon: Link,
    title: "Authority & Link Building",
    desc: [
      "Your website‘s authority and credibility also affect your visibility. Our strategy involves acquiring targeted backlinks, local citations, industry relationships, digital PR opportunities and useful content for your website to support it."
    ]
  },
  {
    icon: Funnel,
    title: "SEO Conversion Optimization",
    desc: [
      "Driving visitors to your site is only half the story. We look to convert organic visitors into potential customers, by optimizing calls to actions, enquiry forms, service-page experiences, trust signals, contact options and any other conversions."
    ]
  },
];

export const servicesContent = {
  label: "SEO Services",
  heading: "Carmel SEO Services Focused on Revenue",
  intro: [
    "SEO must do more than bring visitors to your site. The right approach links your search presence to the end results that really count - telephones, inquiries, appointments, quote requests and sales. Geekonomy blends together areas of SEO to produce a search strategy based upon such results."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": "Grow your Carmel business with a tailored SEO strategy built around your goals. From local SEO and on-page optimization to content and Google visibility, we help you attract more customers, improve rankings, and achieve sustainable growth.",
    "buttonText": "Get a Free Plan"
  },
  bottom: [
    "Collectively, they provide your business with a cohesive SEO plan and not merely a series of disconnected tactics. As a Carmel SEO firm Geekonomy has the ability to focus on those aspects that represent the highest potential, considering your website, competition, industry, and company goals."
  ],
  card: Items
} satisfies IconCardLayout;
