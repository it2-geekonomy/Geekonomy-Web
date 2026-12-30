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
      "Enhance your discoverability when your customers search for businesses and services in Rock Hill. We optimize your local presence, enhance your location signals, enhance Google Business Profile discoverability and make sure your business ranks in relevant local searches."
    ]
  },
  {
    icon: FileText,
    title: "On-Page SEO",
    desc: [
      "We optimize service pages and other key website content for search intent, the most relevant keywords, page architecture, internal links, and conversion potential. Any page we create is ultimately valuable to both search engines and visitors."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Technical problems can stop most important pages from being properly crawled, indexed and understood. We cover issues with the site architecture, indexing, redirects, page speed, mobile usability, structured data and other technical aspects."
    ]
  },
  {
    icon: StickyNote,
    title: "Content & Topical Authority",
    desc: [
      "We produce content that complements your core services and addresses the questions your target customers are seeking answers to. We create clusters of interlinked subjects that build greater relevance."
    ]
  },
  {
    icon: Link,
    title: "Link Building & Authority",
    desc: [
      "Related and trustworthy links can add strength to your site and help to support competitively ranked positions. We are more concerned with quality and relevance rather than a large number of backlinking not relative to the site."
    ]
  },
];

export const servicesContent = {
  label: "SEO Services",
  heading: "SEO Services Built Around Your Business Goals",
  intro: [
    "Good SEO is not putting a few pages up on your site or that couple of killer keywords for your locations. Your website needs the right blend of performance, relevant content, local signals, and authority to perform consistently in search."
  ],
  bottom: [
    "These services are integrated within a strategic SEO plan aimed at generating targeted natural search visitors and making search visibility work for you."
  ],
  card: Items
} satisfies IconCardLayout;
